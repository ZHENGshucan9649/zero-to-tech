function changeText() {
  document.getElementById('msg').textContent = '你刚刚触发了一段 JavaScript。';
}
// 原来的按钮功能（保留，并增加点击计数）
let clickCount = 0;

function changeText() {
  const msg = document.getElementById("msg");
  const texts = [
    "这是我的第一个网页，现在它有了一点样式。多了一个111",
    "你点了我！JavaScript 正在改变页面内容 🎉",
    "再点一次试试，文案会继续变化～",
    "厉害，你已经掌握事件绑定了！"
  ];
  clickCount++;
  document.getElementById("clickCount").textContent = clickCount;
  msg.textContent = texts[clickCount % texts.length];
}

// 表单提交
function submitForm(event) {
  event.preventDefault(); // 阻止页面刷新
  const name = document.getElementById("nameInput").value.trim();
  const message = document.getElementById("messageInput").value.trim();
  const result = document.getElementById("formResult");

  if (!name) {
    result.textContent = "请先填写名字～";
    return false;
  }
  result.textContent = `谢谢 ${name} 的留言：${message || "（没有留言内容）"}`;
  document.getElementById("contactForm").reset();
  return false;
}