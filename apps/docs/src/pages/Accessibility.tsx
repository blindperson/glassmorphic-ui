export function Accessibility() {
  return (
    <article className="doc-page">
      <p className="eyebrow">无障碍</p>
      <h1>行为优先于材质</h1>
      <section className="doc-section">
        <h2>共同基线</h2>
        <ul>
          <li>所有操作使用原生语义元素并支持 forwardRef，保留清晰的 focus-visible 状态。</li>
          <li>触控目标以 44px 为基线；Dock 不要求 hover 才可完成操作。</li>
          <li>交互组件明确键盘、焦点、ARIA 与降低透明度策略。</li>
          <li>复杂背景中的内容需以 thick / solid 保持阅读对比度。</li>
        </ul>
      </section>
      <section className="doc-section">
        <h2>键盘总表</h2>
        <div className="key-table">
          <span>Tabs</span><span>ArrowLeft / ArrowRight / Home / End</span>
          <span>Menu / Dropdown</span><span>Roving tabindex、ArrowUp / ArrowDown / Home / End / Enter / Space / Escape</span>
          <span>Modal / Sheet / Tour</span><span>Tab 约束焦点，Escape 关闭并恢复触发器焦点</span>
          <span>Tooltip</span><span>hover 与 focus-within 显示，Escape 关闭</span>
          <span>Button / Dock</span><span>原生 Enter / Space 行为</span>
          <span>Radio</span><span>同 name 组使用方向键移动，Space 选择</span>
          <span>Slider</span><span>方向键 / Home / End / PageUp / PageDown 调整数值</span>
          <span>Table</span><span>表头排序按钮与分页按钮均使用原生 button</span>
        </div>
      </section>
    </article>
  )
}
