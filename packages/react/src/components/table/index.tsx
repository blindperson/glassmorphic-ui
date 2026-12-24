'use client'

import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassTableColumn<T> = {
  key: string
  title: ReactNode
  dataIndex?: keyof T | string
  render?: (value: unknown, record: T, index: number) => ReactNode
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sorter?: (a: T, b: T) => number
  defaultSortOrder?: 'ascend' | 'descend'
}

export type GlassTablePagination = {
  current?: number
  defaultCurrent?: number
  pageSize?: number
  total?: number
  onChange?: (page: number) => void
}

export type GlassTableRowSelection<T> = {
  selectedRowKeys?: string[]
  onChange?: (selectedRowKeys: string[], selectedRows: T[]) => void
}

export type GlassTableProps<T> = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  columns: GlassTableColumn<T>[]
  dataSource: T[]
  rowKey: keyof T | ((record: T) => string)
  loading?: boolean
  rowSelection?: GlassTableRowSelection<T>
  pagination?: false | GlassTablePagination
  emptyText?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

function getRowKey<T>(record: T, rowKey: keyof T | ((record: T) => string)): string {
  if (typeof rowKey === 'function') return rowKey(record)
  const value = record[rowKey]
  return String(value ?? '')
}

function getCellValue<T>(record: T, dataIndex: keyof T | string | undefined): unknown {
  if (dataIndex === undefined) return undefined
  return (record as Record<string, unknown>)[String(dataIndex)]
}

function buildPageRange(current: number, totalPages: number): Array<number | 'ellipsis-start' | 'ellipsis-end'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }
  const pages: Array<number | 'ellipsis-start' | 'ellipsis-end'> = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(totalPages - 1, current + 1)
  if (start > 2) pages.push('ellipsis-start')
  for (let p = start; p <= end; p++) pages.push(p)
  if (end < totalPages - 1) pages.push('ellipsis-end')
  pages.push(totalPages)
  return pages
}

type SortState = { key: string; order: 'ascend' | 'descend' } | null

function GlassTableInner<T>(
  {
    columns,
    dataSource,
    rowKey,
    loading = false,
    rowSelection,
    pagination,
    emptyText,
    size = 'md',
    className,
    ...props
  }: GlassTableProps<T>,
  ref: Ref<HTMLDivElement>,
) {
  const [sort, setSort] = useState<SortState>(() => {
    const column = columns.find((col) => col.defaultSortOrder)
    return column ? { key: column.key, order: column.defaultSortOrder! } : null
  })

  const sortedData = useMemo(() => {
    if (!sort) return dataSource
    const column = columns.find((col) => col.key === sort.key)
    if (!column?.sorter) return dataSource
    const next = [...dataSource]
    next.sort((a, b) => {
      const result = column.sorter!(a, b)
      return sort.order === 'ascend' ? result : -result
    })
    return next
  }, [dataSource, sort, columns])

  const pageSize = pagination && pagination.pageSize !== undefined && pagination.pageSize > 0
    ? pagination.pageSize
    : 10
  const total = pagination && pagination.total !== undefined ? pagination.total : sortedData.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const isPageControlled = Boolean(pagination && typeof pagination === 'object' && pagination.current !== undefined)
  const [internalPage, setInternalPage] = useState(() => (
    pagination && typeof pagination === 'object' && pagination.defaultCurrent !== undefined
      ? Math.max(1, pagination.defaultCurrent)
      : 1
  ))

  useEffect(() => {
    if (!isPageControlled && internalPage > pageCount) {
      setInternalPage(pageCount)
    }
  }, [isPageControlled, internalPage, pageCount])

  const rawPage = isPageControlled && pagination && typeof pagination === 'object'
    ? pagination.current!
    : internalPage
  const currentPage = Math.min(Math.max(1, rawPage), pageCount)

  // Only slice locally when dataSource actually holds more rows than one page;
  // server-paginated tables pass only the current page's slice alongside a larger `total`.
  const pagedData = useMemo(() => {
    if (pagination === false) return sortedData
    if (sortedData.length <= pageSize && total > sortedData.length) return sortedData
    const start = (currentPage - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, pagination, currentPage, pageSize, total])

  const selectedKeys = rowSelection?.selectedRowKeys ?? []
  const allPageKeys = pagedData.map((record) => getRowKey(record, rowKey))
  const allPageSelected = allPageKeys.length > 0 && allPageKeys.every((key) => selectedKeys.includes(key))
  const somePageSelected = allPageKeys.some((key) => selectedKeys.includes(key)) && !allPageSelected

  const toggleSort = (key: string) => {
    const column = columns.find((col) => col.key === key)
    if (!column?.sorter) return
    setSort((previous) => {
      if (previous?.key === key) {
        return previous.order === 'ascend' ? { key, order: 'descend' } : null
      }
      return { key, order: 'ascend' }
    })
  }

  const toggleRow = (record: T) => {
    if (!rowSelection) return
    const key = getRowKey(record, rowKey)
    const nextKeys = selectedKeys.includes(key)
      ? selectedKeys.filter((item) => item !== key)
      : [...selectedKeys, key]
    const keySet = new Set(nextKeys)
    const nextRows = dataSource.filter((item) => keySet.has(getRowKey(item, rowKey)))
    rowSelection.onChange?.(nextKeys, nextRows)
  }

  const toggleAllPage = () => {
    if (!rowSelection) return
    const pageKeySet = new Set(allPageKeys)
    const otherKeys = selectedKeys.filter((key) => !pageKeySet.has(key))
    const nextKeys = allPageSelected ? otherKeys : [...otherKeys, ...allPageKeys]
    const keySet = new Set(nextKeys)
    const nextRows = dataSource.filter((item) => keySet.has(getRowKey(item, rowKey)))
    rowSelection.onChange?.(nextKeys, nextRows)
  }

  const goToPage = (page: number) => {
    const clamped = Math.min(Math.max(1, page), pageCount)
    if (clamped === currentPage) return
    if (!isPageControlled) setInternalPage(clamped)
    if (pagination && typeof pagination === 'object') pagination.onChange?.(clamped)
  }

  const pageItems = buildPageRange(currentPage, pageCount)

  return (
    <div ref={ref} {...props} className={join('gm-table-wrapper', `gm-table-${size}`, loading && 'gm-table-is-loading', className)}>
      <div className="gm-table-container">
        <div className="gm-table-scroll">
          <table className="gm-table" aria-busy={loading || undefined}>
            <thead>
              <tr>
                {rowSelection && (
                  <th className="gm-table-cell gm-table-selection" scope="col">
                    <label className="gm-table-check-label">
                      <input
                        type="checkbox"
                        aria-label="选择当前页所有行"
                        checked={allPageSelected}
                        ref={(element) => {
                          if (element) element.indeterminate = somePageSelected
                        }}
                        onChange={toggleAllPage}
                      />
                    </label>
                  </th>
                )}
                {columns.map((column) => {
                  const active = sort?.key === column.key
                  const order = active ? sort.order : undefined
                  const sortable = Boolean(column.sorter)
                  return (
                    <th
                      key={column.key}
                      className={join(
                        'gm-table-cell',
                        `gm-table-align-${column.align ?? 'left'}`,
                        sortable && 'gm-table-sortable',
                        active && 'gm-table-sorted',
                      )}
                      style={{ width: column.width }}
                      scope="col"
                      aria-sort={order ? (order === 'ascend' ? 'ascending' : 'descending') : undefined}
                    >
                      {sortable ? (
                        <button type="button" className="gm-table-sort-button" onClick={() => toggleSort(column.key)}>
                          <span>{column.title}</span>
                          <span className="gm-table-sort-icons" aria-hidden="true">
                            <span className={join('gm-table-sort-up', active && order === 'ascend' && 'gm-table-sort-active')}>▲</span>
                            <span className={join('gm-table-sort-down', active && order === 'descend' && 'gm-table-sort-active')}>▼</span>
                          </span>
                        </button>
                      ) : (
                        column.title
                      )}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {pagedData.map((record, index) => {
                const key = getRowKey(record, rowKey)
                const selected = selectedKeys.includes(key)
                return (
                  <tr key={key} className={join('gm-table-row', selected && 'gm-table-row-selected')}>
                    {rowSelection && (
                      <td className="gm-table-cell gm-table-selection">
                        <label className="gm-table-check-label">
                          <input
                            type="checkbox"
                            aria-label={`选择行 ${key}`}
                            checked={selected}
                            onChange={() => toggleRow(record)}
                          />
                        </label>
                      </td>
                    )}
                    {columns.map((column) => {
                      const value = getCellValue(record, column.dataIndex)
                      const content = column.render ? column.render(value, record, index) : String(value ?? '')
                      return (
                        <td
                          key={column.key}
                          className={join('gm-table-cell', `gm-table-align-${column.align ?? 'left'}`)}
                        >
                          {content}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {pagedData.length === 0 && !loading && (
          <div className="gm-table-empty">
            {emptyText ?? '暂无数据'}
          </div>
        )}
        {loading && (
          <div className="gm-table-loading" role="status" aria-live="polite">
            <div className="gm-table-loading-spinner" aria-hidden="true" />
            <span>加载中…</span>
          </div>
        )}
      </div>
      {pagination !== false && pageCount > 1 && (
        <nav className="gm-table-pagination" aria-label="表格分页">
          <button
            type="button"
            className="gm-table-page-button"
            disabled={currentPage <= 1}
            onClick={() => goToPage(currentPage - 1)}
          >
            上一页
          </button>
          {pageItems.map((item) => (
            typeof item === 'number' ? (
              <button
                key={item}
                type="button"
                className={join('gm-table-page-button', item === currentPage && 'gm-table-page-active')}
                aria-current={item === currentPage ? 'page' : undefined}
                onClick={() => goToPage(item)}
              >
                {item}
              </button>
            ) : (
              <span key={item} className="gm-table-page-ellipsis" aria-hidden="true">…</span>
            )
          ))}
          <button
            type="button"
            className="gm-table-page-button"
            disabled={currentPage >= pageCount}
            onClick={() => goToPage(currentPage + 1)}
          >
            下一页
          </button>
          <span className="gm-table-pagination-info">
            共 {total} 条
          </span>
        </nav>
      )}
    </div>
  )
}

export const GlassTable = forwardRef(GlassTableInner) as <T>(
  props: GlassTableProps<T> & { ref?: Ref<HTMLDivElement> },
) => ReactNode
