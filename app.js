import { products } from "./catalog.js";

const view = document.querySelector("#view");
const search = document.querySelector(".search");
const notice = document.querySelector("#notice");
const money = new Intl.NumberFormat("vi-VN", {style:"currency", currency:"VND"});
const byId = new Map(products.map(product => [product.id, product]));
const categories = ["Tất cả", ...new Set(products.map(product => product.category))];
const styles = {
  "ChatGPT Plus":["✳","#dbece0","#205040"], "Canva Pro":["C","#dedcff","#42368d"],
  "Grok Plus":["G","#e1e5ec","#263547"], "Muse AI":["M","#e8f4bd","#3e5227"],
  "Spotify Premium":["S","#d4f0da","#176145"], "Adobe All Apps":["A","#ffe0db","#8b2b41"],
  "Grok Premium":["G","#e1e5ec","#263547"], "CapCut Pro":["C","#e7ebf0","#233447"],
  "Figma Pro Edu":["F","#fee4d7","#903d2b"], "Canva Edu Admin":["C","#dedcff","#42368d"]
};

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem("biteai:" + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem("biteai:" + key, JSON.stringify(value)); }
  catch { tell("Trình duyệt chưa lưu được dữ liệu thử."); }
}
let cart = read("cart", {});
let orders = read("orders", []);
let category = "Tất cả";
let sort = "default";
let query = "";
const filters = {price:"",term:"",delivery:"",stock:""};
let checkout = [];
let timer;

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}
function normalize(value) {
  return value.toLocaleLowerCase("vi").normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g,"d");
}
function tell(message) {
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { notice.hidden = true; }, 2400);
}
function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
function art(product) {
  const [glyph,tint,ink] = styles[product.name] ?? [product.name[0],"#e8ecd9","#385341"];
  return `<div class="art" aria-hidden="true" style="--tint:${tint};--glyph:${ink}"><span>${glyph}</span></div>`;
}
function button(action,label,attrs="",kind="") {
  return `<button class="button ${kind}" type="button" data-action="${action}" ${attrs}>${label}</button>`;
}
function page(title, content) {
  return `<section class="page"><a class="back" href="#shop">← Cửa hàng</a><h1 class="page-title">${title}</h1>${content}</section>`;
}
function shop() {
  return `<section class="hero"><div class="hero-copy"><h1>Công cụ số.<br><span>Chọn đúng gói.</span></h1>
    <p>Tìm gói AI, thiết kế, giải trí và làm việc theo nhu cầu của cậu.</p>
    <a class="button primary" href="#products">Khám phá sản phẩm</a></div>
    <div class="hero-art" aria-hidden="true"><div class="hero-tile">B.</div></div></section>
    <section class="collection"><div class="toolbar"><h2>Đang bán</h2><a href="#products">Xem tất cả →</a></div>
    <div class="filters">${categories.slice(1).map(name => `<button class="filter" data-action="category" data-value="${name}">${name}</button>`).join("")}</div>
    <div class="grid">${products.filter(product=>product.stock>0).slice(0,8).map(card).join("")}</div></section>`;
}
function filterSelect(name,label,options) {
  return `<label>${label}<select data-filter="${name}"><option value="">Tất cả</option>${options.map(([value,text])=>
    `<option value="${escape(value)}" ${filters[name]===value ? "selected" : ""}>${escape(text)}</option>`
  ).join("")}</select></label>`;
}
function listing() {
  return `<section class="page"><a class="back" href="#shop">← Cửa hàng</a>
    <div class="toolbar"><div><h1 class="page-title">Danh sách sản phẩm</h1><p class="hint" id="result-count" role="status"></p></div>
    <select id="sort" aria-label="Sắp xếp"><option value="default">Đề xuất</option><option value="ascending">Giá thấp đến cao</option><option value="descending">Giá cao đến thấp</option><option value="stock">Ưu tiên còn hàng</option></select></div>
    <div class="filters">${categories.map(name => `<button class="filter" data-action="category" data-value="${name}" aria-pressed="${name===category}">${name}</button>`).join("")}</div>
    <div class="refine">
      ${filterSelect("price","Khoảng giá",[["low","Dưới 50.000đ"],["middle","50.000–150.000đ"],["high","Trên 150.000đ"]])}
      ${filterSelect("term","Kỳ hạn hoặc hạn mức",[...new Set(products.map(item=>item.term))].map(term=>[term,term]))}
      ${filterSelect("delivery","Cách giao",[...new Set(products.map(deliveryType))].map(type=>[type,type]))}
      ${filterSelect("stock","Tồn kho",[["available","Còn hàng"],["unavailable","Hết hàng"]])}
    </div>
    <div id="grid" class="grid"></div></section>`;
}
function deliveryType(product) {
  return product.delivery.split(" · ")[0];
}
function matchesPrice(product) {
  if (filters.price==="low") return product.price<50000;
  if (filters.price==="middle") return product.price>=50000 && product.price<=150000;
  return filters.price!=="high" || product.price>150000;
}
function card(product) {
  return `<article class="card"><a class="product-link" href="#product/${product.id}">${art(product)}<div class="card-body">
    <p class="hint">${escape(product.category)}</p><h3>${escape(product.name)}</h3>
    <p class="hint">${escape(product.term)} · ${escape(product.delivery)}</p>
    <p class="price">${money.format(product.price)}</p>
    <p class="hint ${product.stock ? "" : "out"}">${product.stock ? "Còn hàng" : "Hết hàng"}</p>
    </div></a></article>`;
}
function filterProducts() {
  const grid = document.querySelector("#grid");
  const keyword = normalize(query.trim());
  const visible = products.filter(product =>
    (category==="Tất cả" || product.category===category) &&
    matchesPrice(product) &&
    (!filters.term || product.term===filters.term) &&
    (!filters.delivery || deliveryType(product)===filters.delivery) &&
    (!filters.stock || (filters.stock==="available") === (product.stock>0)) &&
    normalize([product.title,product.name,product.category,product.term,product.delivery].join(" ")).includes(keyword)
  );
  if (sort==="ascending") visible.sort((a,b)=>a.price-b.price);
  if (sort==="descending") visible.sort((a,b)=>b.price-a.price);
  if (sort==="stock") visible.sort((a,b)=>Number(b.stock>0)-Number(a.stock>0));
  document.querySelector("#result-count").textContent = visible.length + " sản phẩm · Giá và kho bản mẫu";
  grid.innerHTML = visible.length ? visible.map(card).join("") : '<p class="panel empty">Chưa tìm thấy sản phẩm phù hợp. <button type="button" class="plain" data-action="reset">Xóa bộ lọc</button></p>';
}
function detail(product) {
  const variants = products.filter(item => item.name===product.name);
  const disabled = product.stock ? "" : "disabled";
  return page(escape(product.name), `<div class="split product-detail">${art(product)}<div class="panel">
    <p class="muted">${escape(product.title)}</p><p class="price">${money.format(product.price)}</p>
    ${variants.length>1 ? `<div class="filters">${variants.map(item=>`<a class="filter" href="#product/${item.id}" aria-current="${item.id===product.id ? "page" : "false"}">${escape(item.term)} · ${money.format(item.price)}</a>`).join("")}</div>` : ""}
    <dl class="facts"><div><dt>Kỳ hạn hoặc hạn mức</dt><dd>${escape(product.term)}</dd></div>
    <div><dt>Cách nhận</dt><dd>${escape(product.delivery)}</dd></div>
    <div><dt>Bảo hành theo thông tin từ shop</dt><dd>${escape(product.warranty)}. Gửi yêu cầu cho BiteAI trong Đơn mua.</dd></div>
    <div><dt>Tình trạng</dt><dd>${product.stock ? "Còn " + product.stock + " theo dữ liệu mẫu" : "Hết hàng"}</dd></div></dl>
    <div class="actions purchase-actions">${button("add","Thêm vào giỏ",`data-id="${product.id}" ${disabled}`)}
    ${button("buy","Mua ngay",`data-id="${product.id}" ${disabled}`,"primary")}</div></div></div>`);
}
function cartLines() {
  return Object.entries(cart).flatMap(([id,item]) => byId.has(id) ? [{product:byId.get(id), ...item}] : []);
}
function total(lines) { return lines.reduce((sum,line)=>sum+line.product.price*line.quantity,0); }
function cartPage() {
  const lines = cartLines();
  if (!lines.length) return page("Giỏ hàng", '<div class="panel"><p>Giỏ hàng đang trống.</p><div class="actions"><a class="button primary" href="#shop">Xem sản phẩm</a></div></div>');
  const chosen = lines.filter(line=>line.selected && line.quantity<=line.product.stock);
  return page("Giỏ hàng", `<div class="split"><div class="panel"><h2>Sản phẩm trong giỏ</h2>
    ${lines.map(({product,quantity,selected})=>`<div class="row"><div><label><input type="checkbox" data-select="${product.id}" ${selected ? "checked" : ""} ${quantity>product.stock ? "disabled" : ""}><strong>${escape(product.name)}</strong></label>
    <p class="hint">${escape(product.term)} · ${escape(product.delivery)}</p><div class="counter">
    <button type="button" data-action="minus" data-id="${product.id}" aria-label="Giảm số lượng" ${quantity<=1 ? "disabled" : ""}>−</button>${quantity}
    <button type="button" data-action="plus" data-id="${product.id}" aria-label="Tăng số lượng" ${quantity>=product.stock ? "disabled" : ""}>+</button>
    <button class="plain" type="button" data-action="remove" data-id="${product.id}">Bỏ</button></div></div><strong>${money.format(product.price*quantity)}</strong></div>`).join("")}
    </div><div class="panel"><h2>Tạm tính</h2><p class="hint">${chosen.length} loại sản phẩm đã chọn</p><p class="price">${money.format(total(chosen))}</p>
    <div class="actions">${button("cart-checkout","Thanh toán",chosen.length ? "" : "disabled","primary")}</div></div></div>`);
}
function checkoutPage() {
  if (!checkout.length) return page("Thanh toán", '<div class="panel">Chọn sản phẩm trước khi thanh toán.</div>');
  return page("Thanh toán", `<form id="digital-checkout" class="split"><div class="panel"><h2>Thông tin nhận hàng số</h2>
    <label for="recipient">Email nhận thông báo</label>
    <input id="recipient" name="recipient" type="email" required value="khach-thu@example.com" autocomplete="off">
    <p class="hint">Dùng email mẫu để thử. Khi đơn được giao, mở Đơn mua để xem sản phẩm và hướng dẫn.</p>
    <h2 class="section-heading">Sản phẩm đã chọn</h2>
    ${checkout.map(({product,quantity})=>`<div class="row"><div><strong>${escape(product.name)}</strong><p class="hint">${escape(product.term)} · Số lượng ${quantity}</p><p class="hint">${escape(product.delivery)}</p></div><strong>${money.format(product.price*quantity)}</strong></div>`).join("")}
    </div><div class="panel"><h2>Thanh toán QR</h2><p class="bubble">Mô phỏng thanh toán cho bản mẫu. Không phát sinh giao dịch.</p>
    <p class="muted">Tổng thanh toán</p><p class="price">${money.format(total(checkout))}</p>
    <div class="actions"><button class="button primary" type="submit" value="paid">Mô phỏng đã thanh toán</button>
    <button class="button" type="submit" value="pending">Lưu đơn chờ thanh toán</button></div></div></form>`);
}
function orderProgress(order) {
  const delivered = order.delivered ?? order.paid;
  const step = delivered ? 2 : (order.paid ? 1 : 0);
  return `<ol class="progress" aria-label="Tiến độ đơn hàng">${["Chờ thanh toán","Đang chuẩn bị hàng","Đã giao"].map((label,index)=>
    `<li class="${index<=step ? "reached" : ""}" ${index===step ? 'aria-current="step"' : ""}>${label}</li>`
  ).join("")}</ol>`;
}
function receiveGuide(product,orderId,index) {
  const type = product.delivery;
  let guide = "Đăng nhập dịch vụ bằng thông tin được giao. Kiểm tra tên gói và thời hạn ngay sau khi nhận.";
  if (type.includes("Mã")) guide = "Mở mục quy đổi mã trong dịch vụ, nhập mã nhận được rồi kiểm tra thời hạn gói.";
  if (type.includes("Nâng cấp") || type.includes("Nạp")) guide = "Mở yêu cầu hỗ trợ và cung cấp email cần nâng cấp hoặc nạp. BiteAI tiếp nhận và cập nhật kết quả tại đơn.";
  return `<details class="receive"><summary>Nhận hàng và xem hướng dẫn</summary>
    <p><strong>${escape(type)}</strong></p><p>${guide}</p>
    <p class="hint">Tham chiếu mô phỏng ${escape(orderId)}-${index+1}</p></details>`;
}
function orderPage() {
  if (!orders.length) return page("Đơn mua", '<div class="panel">Chưa có đơn mẫu. <a href="#shop"><strong>Chọn sản phẩm →</strong></a></div>');
  return page("Đơn mua", `<div class="orders">${orders.map(order => `<section class="panel">
    <div class="order-head"><strong>${escape(order.id)}</strong><span>Đơn mô phỏng</span></div>
    ${order.recipient ? `<p class="hint">Email nhận thông báo · ${escape(order.recipient)}</p>` : ""}
    ${orderProgress(order)}
    ${order.lines.map((line,index)=>`<div class="row"><div><strong>${escape(line.product.name)}</strong><p class="hint">${escape(line.product.term)} · Số lượng ${line.quantity}</p>
    ${(order.delivered ?? order.paid) ? receiveGuide(line.product,order.id,index) : ""}</div><strong>${money.format(line.product.price*line.quantity)}</strong></div>`).join("")}
    <p class="price">${money.format(total(order.lines))}</p>
    ${order.paid ? `${order.delivered===false ? `<div class="actions">${button("deliver","Mô phỏng giao hàng",`data-order="${order.id}"`,"primary")}</div>` : ""}
    <form data-support="${order.id}"><label for="support-${order.id}">Yêu cầu bảo hành hoặc hỗ trợ</label>
    <textarea required id="support-${order.id}" name="message" maxlength="800" placeholder="Mô tả tình trạng để BiteAI tiếp nhận"></textarea>
    <button class="button" type="submit">Gửi yêu cầu mẫu</button></form>
    ${order.tickets.map(ticket=>`<p class="ticket"><strong>Đã tiếp nhận trong bản mẫu</strong><br>${escape(ticket)}</p>`).join("")}`
    : `<div class="actions">${button("settle","Mô phỏng thanh toán",`data-order="${order.id}"`,"primary")}</div>`}
    </section>`).join("")}</div>`);
}
function render() {
  document.querySelector("#cart-count").textContent = cartLines().reduce((sum,item)=>sum+item.quantity,0);
  const route = location.hash.slice(1) || "shop";
  if (route==="cart") view.innerHTML = cartPage();
  else if (route==="checkout") view.innerHTML = checkoutPage();
  else if (route==="orders") view.innerHTML = orderPage();
  else if (route.startsWith("product/") && byId.has(route.split("/")[1])) view.innerHTML = detail(byId.get(route.split("/")[1]));
  else if (route==="products") {
    view.innerHTML = listing();
    document.querySelector("#sort").value = sort;
    filterProducts();
  } else view.innerHTML = shop();
}
function createOrder(paid,recipient) {
  if (!checkout.length) return;
  const order = {id:"BT-"+crypto.getRandomValues(new Uint32Array(2)).join("-"),paid,delivered:false,recipient,
    lines: checkout.map(({product,quantity})=>({product,quantity})),tickets:[]};
  checkout.filter(line=>line.fromCart).forEach(line=>delete cart[line.product.id]);
  orders.unshift(order);
  checkout = [];
  save("cart",cart);
  save("orders",orders);
  go("#orders");
}
function adjustCart(product,delta) {
  if (!product) return;
  const quantity = (cart[product.id]?.quantity ?? 0)+delta;
  if (quantity<1 || quantity>product.stock) return;
  cart[product.id] = {quantity,selected:cart[product.id]?.selected ?? true};
  save("cart",cart);
  render();
}

view.addEventListener("click", event => {
  const control = event.target.closest("[data-action]");
  if (!control || control.disabled) return;
  const {action,id,value,order:orderId} = control.dataset;
  const product = byId.get(id);
  const order = orders.find(item=>item.id===orderId);
  switch (action) {
    case "category": category=value; go("#products"); document.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true}); break;
    case "reset":
      Object.keys(filters).forEach(key=>{ filters[key]=""; });
      query="";
      search.elements.q.value="";
      category="Tất cả";
      render();
      break;
    case "add": adjustCart(product,1); view.querySelector('[data-action="add"]').focus(); tell("Đã cập nhật giỏ hàng."); break;
    case "buy": if (product?.stock) { checkout=[{product,quantity:1}]; go("#checkout"); } break;
    case "plus":
    case "minus": adjustCart(product,action==="plus" ? 1 : -1); break;
    case "remove": delete cart[id]; save("cart",cart); render(); break;
    case "cart-checkout":
      checkout=cartLines().filter(line=>line.selected && line.quantity<=line.product.stock).map(line=>({...line,fromCart:true}));
      if (checkout.length) go("#checkout");
      break;
    case "settle": if (order && !order.paid) { order.paid=true; save("orders",orders); render(); } break;
    case "deliver": if (order?.paid) { order.delivered=true; save("orders",orders); render(); } break;
  }
});
view.addEventListener("change", event => {
  if (event.target.id==="sort") { sort=event.target.value; filterProducts(); }
  const filterKey=event.target.dataset.filter;
  if (filterKey) { filters[filterKey]=event.target.value; filterProducts(); }
  const id=event.target.dataset.select;
  if (id && cart[id]) { cart[id].selected=event.target.checked; save("cart",cart); render(); }
});
view.addEventListener("submit", event => {
  if (event.target.id==="digital-checkout") {
    event.preventDefault();
    createOrder(event.submitter?.value!=="pending",new FormData(event.target).get("recipient").trim());
    return;
  }
  const id=event.target.dataset.support;
  if (!id) return;
  event.preventDefault();
  const order=orders.find(item=>item.id===id);
  const message=new FormData(event.target).get("message").trim();
  if (order?.paid && message) {
    order.tickets.push(message);
    save("orders",orders);
    render();
    tell("Yêu cầu mẫu đã được lưu trên trình duyệt.");
  }
});
search.addEventListener("submit",event=>{ event.preventDefault(); go("#products"); });
search.elements.q.addEventListener("input",event=>{
  query=event.target.value;
  category="Tất cả";
  go("#products");
});
window.addEventListener("hashchange",()=>{ render(); window.scrollTo(0,0); });
render();
