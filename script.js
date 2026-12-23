const products = {
  hawawshi: [
    {
      name: "حواوشي كلاسيك",
      price: 75,
      image: "https://s3media.amwcdn.com/content/622803/conversions/e2dd70e796-attachments-webp.webp"
    },
    {
      name: "حواوشي سجق",
      price: 95,
      image: "https://www.mobtada.com/uploads/images/2023/05/16845853580.jpg"
    },
    {
      name: "حواوشي مكس",
      price: 100,
      image: "https://images.deliveryhero.io/image/talabat/Menuitems/%D8%AD%D9%88%D8%A7%D9%88%D8%B4%D9%8A_%D9%85%D9%8A%D9%83%D8%B3_%D9%84%D8%AD%D9%85%D9%87_%D8%A8%D8%B3%D8%B7%D8%B1%D9%85%D9%87638143117511431520.jpg"
    },
    {
      name: "حواوشي جبنة",
      price: 90,
      image: "https://s3-eu-west-1.amazonaws.com/elmenusv5-stg/Normal/dac7736e-7fe7-4e0d-83cf-7c66b73b364c.jpg"
    },
    {
      name: "حواوشي سبايسي",
      price: 85,
      image: "https://s3media.amwcdn.com/content/622803/conversions/e2dd70e796-attachments-webp.webp"
    },
    {
      name: "حواوشي إسكندراني",
      price: 90,
      image: "https://www.algomhor.com/UploadCache/libfiles/35/7/1200x675o/147.jpg"
    }
  ],

  extras: [
    {
      name: "بطاطس مقلية",
      price: 30,
      image: "https://images.deliveryhero.io/image/talabat/Menuitems/%D8%A8%D8%B7%D8%A7%D8%B7%D8%B3_%D9%85%D8%AD%D9%85%D8%B1%D9%87638079890056859221.jpg"
    },
    {
      name: "بطاطس بالجبنة",
      price: 45,
      image: "https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/masters/cheese-sauce-drizzled-over-golden-french-fries-r8XYqlfkc0FlHDQsne8S4.jpg"
    },
    {
      name: "مخلل مشكل",
      price: 10,
      image: "https://cdn.mafrservices.com/sys-master-root/h1c/ha5/9168805920798/90080_main.jpg"
    }
  ],

  drinks: [
    {
      name: "بيبسي",
      price: 20,
      image: "https://www.knjaznatura.co.rs/files/files/1300001542.jpg"
    },
    {
      name: "7UP",
      price: 20,
      image: "https://www.promiselandmart.com/cdn/shop/files/7-UP_IN_CAN_300ml_1024x1024%402x.jpg?v=1710312755"
    },
    {
      name: "ميرندا",
      price: 20,
      image: "https://media.zid.store/thumbs/3a29f4e9-11d0-49ab-af57-2071ce78e908/6dedb026-839e-4c3b-b815-c4c6f3835ac6-thumbnail-1000x1000-70.jpg"
    }
  ],

  combos: [
    {
      name: "وجبة فردية",
      price: 120,
      image: "https://s3media.amwcdn.com/content/622803/conversions/e2dd70e796-attachments-webp.webp"
    },
    {
      name: "وجبة دبل",
      price: 200,
      image: "https://s3-eu-west-1.amazonaws.com/elmenusv5-stg/Normal/8873b580-0f45-45a1-826e-da8cee693cf7.jpg"
    },
    {
      name: "وجبة العيلة",
      price: 350,
      image: "https://menu22.com/images/79779920_1568107570020474_6291119626751311872_o-scaled.jpg"
    }
  ]
};

// سلة المشتريات
let cart = [];

function showProducts() {
  for (const category in products) {
    const container = document.getElementById(category);

    if (!container) continue;

    container.innerHTML = products[category].map((product, index) => `
      <div class="card">
        <img
          src="${product.image}"
          alt="${product.name}"
          onerror="this.style.display='none'"
        >
        <h3>${product.name}</h3>
        <p>${product.price} جنيه</p>
        <button onclick="addToCart('${category}', ${index})">
          أضف للسلة +
        </button>
      </div>
    `).join("");
  }
}

function addToCart(category, index) {
  const product = products[category][index];

  const existing = cart.find(
    item => item.name === product.name
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  if (!cartItems || !totalElement) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "السلة فارغة";
    totalElement.textContent = "0";
    return;
  }

  let total = 0;

  cartItems.innerHTML = cart.map((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    return `
      <div class="cart-item">
        <span>${item.name} × ${item.quantity}</span>
        <span>${itemTotal} جنيه</span>
        <button onclick="removeItem(${index})">
          حذف
        </button>
      </div>
    `;
  }).join("");

  totalElement.textContent = total;
}

// تشغيل المنيو والسلة
showProducts();
updateCart();

