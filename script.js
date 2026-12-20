const services = [
  {id:1,name:"Home Cleaning",description:"A fresh, spotless space made easy.",price:799,icon:"🧹"},
  {id:2,name:"AC Servicing",description:"Keep your cooling system at its best.",price:999,icon:"❄️"},
  {id:3,name:"Beauty & Grooming",description:"A little self-care, right at home.",price:599,icon:"💆"},
  {id:4,name:"Laundry Care",description:"Fresh clothes, folded with care.",price:399,icon:"🧺"},
  {id:5,name:"Appliance Repair",description:"Careful fixes for everyday appliances.",price:699,icon:"🛠️"},
  {id:6,name:"Car Wash",description:"A clean, polished ride, hassle-free.",price:499,icon:"🚘"}
];
let cart = [];
let skipped = new Set();
const money = amount => "₹" + amount.toLocaleString("en-IN");
const grid = document.getElementById("serviceGrid");
const cartList = document.getElementById("cartList");
function renderServices(){
  grid.innerHTML = services.filter(s=>!skipped.has(s.id)).map(s=>`
    <article class="service-card">
      <div class="service-image" aria-hidden="true">${s.icon}</div>
      <div class="service-content"><h3>${s.name}</h3><p>${s.description}</p>
        <div class="price-actions"><span class="price">${money(s.price)}</span>
          <div class="card-actions"><button class="skip-btn" data-skip="${s.id}">Skip Item</button><button class="add-btn" data-add="${s.id}">Add Item +</button></div>
        </div>
      </div>
    </article>`).join("");
}
function renderCart(){
  cartList.innerHTML = cart.map(item=>`<li class="cart-item"><span><strong>${item.name}</strong><small>${money(item.price)}</small></span><button class="remove" data-remove="${item.id}">Remove</button></li>`).join("");
  document.getElementById("emptyMessage").style.display=cart.length?"none":"block";
  document.getElementById("cartCount").textContent=cart.length;
  const total=cart.reduce((sum,item)=>sum+item.price,0);
  document.getElementById("totalAmount").textContent=money(total);
  document.getElementById("formTotal").textContent=money(total);
  document.getElementById("bookingSummary").textContent=`${cart.length} service${cart.length===1?"":"s"} selected`;
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function addService(id){const item=services.find(s=>s.id===id);if(cart.some(s=>s.id===id)){toast("This service is already in your cart.");return}cart.push(item);renderCart();toast(`${item.name} added to your cart.`)}
grid.addEventListener("click",e=>{const add=e.target.closest("[data-add]");const skip=e.target.closest("[data-skip]");if(add)addService(Number(add.dataset.add));if(skip){skipped.add(Number(skip.dataset.skip));renderServices();toast("Service skipped.");}});
cartList.addEventListener("click",e=>{const btn=e.target.closest("[data-remove]");if(btn){cart=cart.filter(s=>s.id!==Number(btn.dataset.remove));renderCart();}});
document.getElementById("addSelectedBtn").addEventListener("click",()=>{const available=services.filter(s=>!skipped.has(s.id)&&!cart.some(c=>c.id===s.id));if(!available.length){toast("No new services available to add.");return}available.forEach(s=>cart.push(s));renderCart();toast("Available services added to cart.");});
const modal=document.getElementById("bookingModal");
function openBooking(){if(!cart.length){toast("Please add at least one service first.");return}modal.classList.add("show");modal.setAttribute("aria-hidden","false");}
function closeBooking(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true");}
document.getElementById("bookNowBtn").addEventListener("click",openBooking);
document.getElementById("cartBookBtn").addEventListener("click",openBooking);
document.getElementById("closeModal").addEventListener("click",closeBooking);
modal.addEventListener("click",e=>{if(e.target===modal)closeBooking()});
document.getElementById("bookingForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){toast("Your cart is empty.");closeBooking();return}const name=document.getElementById("fullName").value.trim();toast(`Thank you, ${name}! Your booking request is confirmed.`);cart=[];renderCart();e.target.reset();closeBooking();});
document.getElementById("logoutBtn").addEventListener("click",()=>{document.getElementById("username").textContent="Guest";toast("You have been logged out.");});
document.getElementById("username").textContent=localStorage.getItem("jetstormUser")||"Guest";
renderServices();renderCart();