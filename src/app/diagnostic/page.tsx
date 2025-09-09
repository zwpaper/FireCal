export default function DiagnosticPage() {
  return (
    <div style={{ minHeight: '100vh', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#1d4ed8', fontSize: '2rem', marginBottom: '2rem' }}>
        🔍 CSS 诊断页面
      </h1>

      {/* 内联样式测试 - 这个应该始终工作 */}
      <section style={{ marginBottom: '2rem', padding: '1rem', border: '2px solid #ddd', borderRadius: '8px' }}>
        <h2 style={{ color: '#059669', fontSize: '1.5rem', marginBottom: '1rem' }}>
          ✅ 内联样式测试 (应该有绿色标题和边框)
        </h2>
        <p style={{ color: '#6b7280' }}>
          这个部分使用内联样式，应该始终正确显示。如果你看到了绿色标题和灰色边框，说明浏览器正常工作。
        </p>
      </section>

      {/* Tailwind CSS 类名测试 */}
      <section className="mb-8 p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
        <h2 className="text-green-600 text-xl font-bold mb-4">
          🎨 Tailwind CSS 类名测试
        </h2>
        <p className="text-gray-600">
          这个部分使用 Tailwind CSS 类名。如果你看到蓝色背景、绿色标题和圆角边框，说明 Tailwind CSS 正常工作。
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-100 p-3 rounded text-red-800">红色卡片</div>
          <div className="bg-green-100 p-3 rounded text-green-800">绿色卡片</div>
          <div className="bg-blue-100 p-3 rounded text-blue-800">蓝色卡片</div>
        </div>
      </section>

      {/* 渐变背景测试 */}
      <section className="mb-8 p-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg">
        <h2 className="text-white text-xl font-bold mb-4">
          🌈 渐变背景测试
        </h2>
        <p className="text-white">
          这个部分应该有从紫色到粉色的渐变背景。如果你看到了渐变效果，说明高级 CSS 功能正常工作。
        </p>
      </section>

      {/* 阴影和模糊测试 */}
      <section className="mb-8 p-6 bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl border border-gray-200">
        <h2 className="text-gray-900 text-xl font-bold mb-4">
          ✨ 阴影和模糊效果测试
        </h2>
        <p className="text-gray-600">
          这个部分应该有半透明背景、模糊效果和阴影。这些是现代CSS特性。
        </p>
      </section>

      {/* 响应式测试 */}
      <section className="mb-8">
        <h2 className="text-gray-900 text-xl font-bold mb-4">
          📱 响应式设计测试
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(num => (
            <div key={num} className="bg-indigo-100 p-4 rounded-lg text-center font-semibold text-indigo-800">
              网格项 {num}
            </div>
          ))}
        </div>
        <p className="text-gray-600 text-sm mt-4">
          调整浏览器窗口大小，观察网格项的响应式变化：
          <br />• 小屏幕：1列
          <br />• 中等屏幕：2列
          <br />• 大屏幕：4列
        </p>
      </section>

      {/* 交互测试 */}
      <section className="mb-8">
        <h2 className="text-gray-900 text-xl font-bold mb-4">
          🖱️ 交互效果测试
        </h2>
        <div className="flex gap-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            悬停测试
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors">
            次要按钮
          </button>
        </div>
        <p className="text-gray-600 text-sm mt-4">
          鼠标悬停在按钮上应该看到颜色变化效果。
        </p>
      </section>

      {/* 检查信息 */}
      <section className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h2 className="text-yellow-800 text-xl font-bold mb-4">
          ℹ️ 诊断信息
        </h2>
        <div className="text-sm text-yellow-700 space-y-2">
          <p>• <strong>Tailwind CSS 版本:</strong> 3.4.0</p>
          <p>• <strong>Next.js 版本:</strong> 15.5.2</p>
          <p>• <strong>CSS 文件大小:</strong> ~26KB</p>
          <p>• <strong>测试页面:</strong> /diagnostic</p>
        </div>
      </section>

      {/* 故障排除步骤 */}
      <section className="mb-8 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-gray-900 text-xl font-bold mb-4">
          🔧 如果样式不正确，请检查：
        </h2>
        <ol className="list-decimal list-inside text-gray-700 space-y-2">
          <li>按 F12 打开浏览器开发者工具</li>
          <li>查看 Network 选项卡，确认 CSS 文件已加载</li>
          <li>查看 Console 选项卡，检查是否有错误</li>
          <li>在 Elements 选项卡中检查元素的计算样式</li>
          <li>尝试硬刷新页面 (Ctrl+F5 或 Cmd+Shift+R)</li>
          <li>确认服务器正在运行: <code>bun run dev</code></li>
        </ol>
      </section>

      <footer className="text-center text-gray-500 text-sm">
        <p>诊断页面完成 ✨</p>
      </footer>
    </div>
  );
}
