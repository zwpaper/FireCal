export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-blue-600 mb-8">
          CSS 样式测试页面
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* 蓝色卡片 */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-blue-700">蓝色卡片</h3>
            </div>
            <p className="text-blue-600">
              这是一个蓝色主题的测试卡片，用于检验 Tailwind CSS 是否正常工作。
            </p>
          </div>

          {/* 绿色卡片 */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-green-700">绿色卡片</h3>
            </div>
            <p className="text-green-600">
              这是一个绿色主题的测试卡片，展示了不同颜色的样式变量。
            </p>
          </div>

          {/* 红色卡片 */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-red-700">红色卡片</h3>
            </div>
            <p className="text-red-600">
              这是一个红色主题的测试卡片，用于测试颜色系统是否正常。
            </p>
          </div>
        </div>

        {/* 毛玻璃效果测试 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">毛玻璃效果测试</h2>
          <p className="text-gray-600 mb-6">
            这个区域应该有半透明的背景和毛玻璃模糊效果。
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md">
              主要按钮
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors border border-gray-300">
              次要按钮
            </button>
          </div>
        </div>

        {/* 响应式网格测试 */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div
              key={num}
              className="bg-indigo-100 text-indigo-700 rounded-lg p-4 text-center font-bold"
            >
              {num}
            </div>
          ))}
        </div>

        {/* 表单元素测试 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">表单元素测试</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                文本输入框
              </label>
              <input
                type="text"
                placeholder="请输入内容..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                数字输入框
              </label>
              <input
                type="number"
                placeholder="100"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
