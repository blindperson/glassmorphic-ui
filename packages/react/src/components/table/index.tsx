'use client'

import {
  Fragment,
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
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
  ellipsis?: boolean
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

export type GlassTableExpandable<T> = {
  expandedRowRender: (record: T, index: number) => ReactNode
  expandedRowKeys?: string[]
  defaultExpandedRowKeys?: string[]
  onExpand?: (expanded: boolean, record: T) => void
  onExpandedRowsChange?: (expandedKeys: string[]) => void
  rowExpandable?: (record: T) => boolean
}

export type GlassTableProps<T> = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  columns: GlassTableColumn<T>[]
  dataSource: T[]
  rowKey: keyof T | ((record: T) => string)
  loading?: boolean
  rowSelection?: GlassTableRowSelection<T>
  expandable?: GlassTableExpandable<T>
  pagination?: false | GlassTablePagination
  emptyText?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  striped?: boolean
  stickyHeader?: boolean
  scrollY?: number | string
  onRowClick?: (record: T, index: number) => void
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
    expandable,
    pagination,
    emptyText,
    size = 'md',
    striped = false,
    stickyHeader = false,
    scrollY,
    onRowClick,
    className,
    ...props
  }: GlassTableProps<T>,
  ref: Ref<HTMLDivElement>,
) {
  const [sort, setSort] = useState<SortState>(() => {
    const column = columns.find((col) => col.defaultSortOrder)
    return column ? { key: column.key, order: column.defaultSortOrder! } : null
  })

  const isExpandControlled = expandable?.expandedRowKeys !== undefined
  const [internalExpandedKeys, setInternalExpandedKeys] = useState<string[]>(expandable?.defaultExpandedRowKeys ?? [])
  const expandedKeys = isExpandControlled ? expandable!.expandedRowKeys! : internalExpandedKeys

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

  const toggleExpand = (record: T) => {
    if (!expandable) return
    const key = getRowKey(record, rowKey)
    const currentlyExpanded = expandedKeys.includes(key)
    const nextKeys = currentlyExpanded
      ? expandedKeys.filter((item) => item !== key)
      : [...expandedKeys, key]
    if (!isExpandControlled) setInternalExpandedKeys(nextKeys)
    expandable.onExpand?.(!currentlyExpanded, record)
    expandable.onExpandedRowsChange?.(nextKeys)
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
  const totalColSpan = columns.length + (rowSelection ? 1 : 0) + (expandable ? 1 : 0)
  const scrollStyle: CSSProperties | undefined = scrollY !== undefined
    ? { maxHeight: typeof scrollY === 'number' ? `${scrollY}px` : scrollY }
    : undefined

  return (
    <div
      ref={ref}
      {...props}
      className={join(
        'gm-table-wrapper',
        `gm-table-${size}`,
        striped && 'gm-table-striped',
        (stickyHeader || scrollY !== undefined) && 'gm-table-sticky',
        loading && 'gm-table-is-loading',
        className,
      )}
    >
      <div className="gm-table-container">
        <div className="gm-table-scroll" style={scrollStyle}>
          <table className="gm-table" aria-busy={loading || undefined}>
            <thead>
              <tr>
                {expandable && (
                  <th className="gm-table-cell gm-table-expand-col" scope="col" aria-label="展开操作" />
                )}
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
                const canExpand = expandable ? (expandable.rowExpandable ? expandable.rowExpandable(record) : true) : false
                const isExpanded = Boolean(expandable && canExpand && expandedKeys.includes(key))
                return (
                  <Fragment key={key}>
                    <tr
                      className={join(
                        'gm-table-row',
                        selected && 'gm-table-row-selected',
                        Boolean(onRowClick) && 'gm-table-row-clickable',
                      )}
                      onClick={onRowClick ? () => onRowClick(record, index) : undefined}
                    >
                      {expandable && (
                        <td className="gm-table-cell gm-table-expand-col">
                          {canExpand && (
                            <button
                              type="button"
                              className={join('gm-table-expand-btn', isExpanded && 'gm-table-expand-btn-open')}
                              aria-expanded={isExpanded}
                              aria-label={isExpanded ? `收起行 ${key}` : `展开行 ${key}`}
                              onClick={(event) => {
                                event.stopPropagation()
                                toggleExpand(record)
                              }}
                            >
                              ▸
                            </button>
                          )}
                        </td>
                      )}
                      {rowSelection && (
                        <td className="gm-table-cell gm-table-selection" onClick={(event) => event.stopPropagation()}>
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
                        const titleText = column.ellipsis && (typeof content === 'string' || typeof content === 'number')
                          ? String(content)
                          : undefined
                        return (
                          <td
                            key={column.key}
                            title={titleText}
                            className={join(
                              'gm-table-cell',
                              `gm-table-align-${column.align ?? 'left'}`,
                              column.ellipsis && 'gm-table-cell-ellipsis',
                            )}
                          >
                            {content}
                          </td>
                        )
                      })}
                    </tr>
                    {isExpanded && expandable && (
                      <tr className="gm-table-expanded-row">
                        <td colSpan={totalColSpan} className="gm-table-expanded-cell">
                          {expandable.expandedRowRender(record, index)}
                        </td>
                      </tr>
                    )}
                  </Fragment>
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
            第 {currentPage} / {pageCount} 页（共 {total} 条）
          </span>
        </nav>
      )}
    </div>
  )
}

export const GlassTable = forwardRef(GlassTableInner) as <T>(
  props: GlassTableProps<T> & { ref?: Ref<HTMLDivElement> },
) => ReturnType<typeof GlassTableInner>
