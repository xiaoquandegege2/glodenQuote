// 风格配置
const styles = {
  simple: {
    backgroundColor: '#ffffff',
    textColor: '#333333',
    font: '24px Arial',
    padding: 40,
    lineHeight: 1.5
  },
  artistic: {
    backgroundColor: '#f8f0e3',
    textColor: '#5d4037',
    font: '22px "Times New Roman", serif',
    padding: 50,
    lineHeight: 1.6
  },
  tech: {
    backgroundColor: '#1a1a2e',
    textColor: '#00d4ff',
    font: '20px "Courier New", monospace',
    padding: 40,
    lineHeight: 1.4
  },
  vintage: {
    backgroundColor: '#f5e6d3',
    textColor: '#8b4513',
    font: '24px "Georgia", serif',
    padding: 45,
    lineHeight: 1.5
  }
};

// 生成图片
function generateImage() {
  const text = document.getElementById('textInput').value;
  const style = document.getElementById('styleSelect').value;
  
  if (!text) {
    alert('请输入文字内容');
    return;
  }
  
  const styleConfig = styles[style];
  
  // 创建Canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  // 设置字体
  ctx.font = styleConfig.font;
  
  // 计算文本宽度
  const maxWidth = 400 - styleConfig.padding * 2;
  const words = text.split(' ');
  const lines = [];
  let currentLine = words[0];
  
  for (let i = 1; i < words.length; i++) {
    const testLine = currentLine + ' ' + words[i];
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width <= maxWidth) {
      currentLine = testLine;
    } else {
      lines.push(currentLine);
      currentLine = words[i];
    }
  }
  lines.push(currentLine);
  
  // 计算Canvas高度
  const lineHeight = parseInt(styleConfig.font) * styleConfig.lineHeight;
  const canvasHeight = styleConfig.padding * 2 + lines.length * lineHeight;
  
  // 设置Canvas尺寸
  canvas.width = 400;
  canvas.height = canvasHeight;
  
  // 重新获取上下文（因为尺寸改变）
  ctx.font = styleConfig.font;
  
  // 绘制背景
  ctx.fillStyle = styleConfig.backgroundColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 绘制文字
  ctx.fillStyle = styleConfig.textColor;
  ctx.textAlign = 'center';
  
  lines.forEach((line, index) => {
    const y = styleConfig.padding + (index + 0.5) * lineHeight;
    ctx.fillText(line, canvas.width / 2, y);
  });
  
  // 显示预览
  const imagePreview = document.getElementById('imagePreview');
  imagePreview.src = canvas.toDataURL('image/png');
  
  // 显示下载按钮
  document.getElementById('downloadBtn').style.display = 'block';
  
  // 保存Canvas对象，用于下载
  window.generatedCanvas = canvas;
}

// 下载图片
function downloadImage() {
  if (!window.generatedCanvas) {
    alert('请先生成图片');
    return;
  }
  
  const link = document.createElement('a');
  link.download = 'golden_quote.png';
  link.href = window.generatedCanvas.toDataURL('image/png');
  link.click();
}

// 事件监听
document.getElementById('generateBtn').addEventListener('click', generateImage);
document.getElementById('downloadBtn').addEventListener('click', downloadImage);