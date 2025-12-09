// =========================
// SCRIPT LOADING TEST
// =========================
console.log("✅ script.js is loading...");

// =========================
// PRODUCT DATA (frontend side)
// Later this will match your MSSQL Products table
// =========================

const products = [
  {
    id: 1,
    name: "Arctic Polar Fleece",
    price: 79,
    animal: "Polar Bear",
    type: "wild",
    description:
      "A warm polar knit sweater inspired by arctic polar bears. Perfect for cold days and even colder habitats.",
    detailedDescription: "Crafted with premium fleece material, this cozy sweater features a classic fit with ribbed cuffs and hem. The soft, breathable fabric provides exceptional warmth while maintaining comfort. Perfect for layering during winter adventures or casual wear around town.",
    materials: "100% Premium Polyester Fleece",
    careInstructions: "Machine wash cold, tumble dry low. Do not bleach.",
    sizing: "Available in sizes S-XL. True to size with a relaxed fit.",
    features: ["Warm fleece material", "Ribbed cuffs and hem", "Classic fit", "Breathable fabric"],
    donationInfo:
      "This purchase supports polar bear habitat protection in arctic regions.",
    colors: ["#ffffff", "#2c3e50", "#7f8c8d"], // White, Dark Blue, Gray
    image: "img/photo6.jpeg"
  },
  {
    id: 2,
    name: "Sea Turtle Ocean Hoodie",
    price: 72,
    animal: "Sea Turtle",
    type: "wild",
    description:
      "Oversize ocean hoodie featuring a minimal sea turtle print.",
    detailedDescription: "This comfortable oversized hoodie features a relaxed fit perfect for everyday wear. Made from soft cotton blend fabric with a cozy fleece-lined hood and spacious front pocket. The minimal sea turtle design adds a touch of ocean-inspired style.",
    materials: "80% Cotton, 20% Polyester",
    careInstructions: "Machine wash cold with like colors, tumble dry low. Iron on low heat if needed.",
    sizing: "Available in sizes S-XL. Oversized fit - consider sizing down for a more fitted look.",
    features: ["Oversized fit", "Fleece-lined hood", "Front kangaroo pocket", "Soft cotton blend"],
    donationInfo:
      "This purchase helps keep nesting beaches and ocean habitats plastic-free.",
    colors: ["#2ecc71"], // Only one color - green
    image: "img/photo7.png"
  },
  {
    id: 3,
    name: "Snow Leopard Knit Sweater",
    price: 75,
    animal: "Snow Leopard",
    type: "wild",
    description:
      "Cozy knit sweater with a subtle snow leopard pattern.",
    detailedDescription: "Handcrafted with premium yarn, this elegant knit sweater features a sophisticated snow leopard-inspired pattern. The soft, chunky knit provides warmth and texture, making it a perfect statement piece for fall and winter seasons.",
    materials: "100% Acrylic Yarn",
    careInstructions: "Hand wash cold or gentle cycle, lay flat to dry. Do not wring or tumble dry.",
    sizing: "Available in sizes S-XL. Standard fit with comfortable stretch.",
    features: ["Chunky knit texture", "Subtle pattern design", "Comfortable stretch", "Premium yarn"],
    donationInfo:
      "This purchase supports anti-poaching and snow leopard tracking projects.",
    colors: ["#2980b9", "#ffffff"], // Blue (main - darker), White
    image: "img/photo8.png"
  },
  {
    id: 4,
    name: "Red Panda Forest Cardigan",
    price: 68,
    animal: "Red Panda",
    type: "wild",
    description:
      "Soft forest cardigan inspired by red pandas and bamboo forests.",
    detailedDescription: "A versatile open-front cardigan perfect for layering. Made from soft, lightweight fabric that drapes beautifully. The earthy color palette reflects the natural forest habitat of red pandas, making it a timeless addition to any wardrobe.",
    materials: "70% Cotton, 30% Polyester",
    careInstructions: "Machine wash cold, hang dry or tumble dry low. Remove promptly to prevent wrinkles.",
    sizing: "Available in sizes S-XL. Relaxed fit designed for comfortable layering.",
    features: ["Open front design", "Lightweight fabric", "Versatile layering piece", "Soft texture"],
    donationInfo:
      "This purchase helps protect forest corridors and bamboo habitats for red pandas.",
    colors: ["#e74c3c", "#e67e22"], // Red (main), Orange (secondary)
    image: "img/photo9.png"
  },
  {
    id: 5,
    name: "Orca Wave Beanie",
    price: 39,
    animal: "Orca",
    type: "wild",
    description:
      "Knit beanie with a clean orca-inspired wave line art.",
    detailedDescription: "A stylish and warm beanie featuring a minimalist wave pattern inspired by orca movements. Made from soft, stretchy knit material that fits comfortably on all head sizes. Perfect for keeping warm while making a statement about ocean conservation.",
    materials: "100% Acrylic Knit",
    careInstructions: "Hand wash cold, lay flat to dry. Do not tumble dry or wring.",
    sizing: "One size fits all. Stretchy material accommodates most head sizes.",
    features: ["Stretchy fit", "Minimalist design", "Soft knit material", "One size fits all"],
    donationInfo:
      "This purchase supports marine life protection and cleaner oceans.",
    colors: ["#ffffff", "#2c3e50"], // White (main), Dark Blue (secondary)
    image: "img/photo10.png"
  },
  {
    id: 6,
    name: "Wolf Night Track Tee",
    price: 45,
    animal: "Wolf",
    type: "wild",
    description:
      "Organic cotton t-shirt with a minimal night wolf print.",
    detailedDescription: "Made from 100% organic cotton, this comfortable t-shirt features a subtle wolf silhouette design. The breathable fabric and classic fit make it perfect for everyday wear, while the eco-friendly materials reflect our commitment to sustainability.",
    materials: "100% Organic Cotton",
    careInstructions: "Machine wash cold, tumble dry low or hang dry. Use eco-friendly detergent.",
    sizing: "Available in sizes S-XL. Classic fit, true to size.",
    features: ["Organic cotton", "Breathable fabric", "Eco-friendly", "Classic fit"],
    donationInfo:
      "This purchase helps fund monitoring of wolf packs and their ecosystems.",
    colors: ["#000000"], // Only one color - black
    image: "img/photo11.png"
  },
  {
    id: 7,
    name: "Flamingo Coral Oversize Tee",
    price: 49,
    animal: "Flamingo",
    type: "wild",
    description:
      "Oversize flamingo tee in coral tones, inspired by wetlands.",
    detailedDescription: "A vibrant oversized t-shirt featuring beautiful coral and pink tones reminiscent of flamingo feathers. The relaxed fit and soft cotton material provide ultimate comfort, while the bold colors add a pop of style to any outfit.",
    materials: "100% Cotton",
    careInstructions: "Machine wash cold with similar colors, tumble dry low. Wash inside out to preserve print.",
    sizing: "Available in sizes S-XL. Oversized fit - size down for a more fitted look.",
    features: ["Oversized fit", "Vibrant colors", "Soft cotton", "Comfortable wear"],
    donationInfo:
      "This purchase supports wetland restoration and flamingo nesting areas.",
    colors: ["#fad0c4", "#ffffff"], // Coral (main - color 2), White (secondary)
    image: "img/photo12.png"
  },
  {
    id: 8,
    name: "Lynx Mountain Zip Hoodie",
    price: 74,
    animal: "Lynx",
    type: "wild",
    description:
      "Mountain zip hoodie inspired by lynx silhouettes and alpine forests.",
    detailedDescription: "A versatile zip-up hoodie perfect for mountain adventures or casual wear. Features a full zip front, adjustable drawstring hood, and spacious front pockets. The durable fabric and alpine-inspired color palette make it both functional and stylish.",
    materials: "80% Cotton, 20% Polyester",
    careInstructions: "Machine wash cold, tumble dry low. Zip up before washing to protect the zipper.",
    sizing: "Available in sizes S-XL. Standard fit with room for layering.",
    features: ["Full zip front", "Adjustable hood", "Front pockets", "Durable fabric"],
    donationInfo:
      "This purchase helps protect lynx corridors and mountain forest habitats.",
    colors: ["#bdc3c7", "#000000"], // Light Gray (main), Black (secondary)
    image: "img/photo13.png"
  },
  {
    id: 9,
    name: "Shelter Cat Collab Tee",
    price: 42,
    animal: "Street Cat",
    type: "collab",
    description:
      "Collaboration t-shirt featuring an illustrated street cat.",
    detailedDescription: "A special collaboration piece featuring a charming illustrated street cat design. Made from soft, comfortable cotton, this tee supports local animal shelters with every purchase. The playful design celebrates rescue cats and the shelters that care for them.",
    materials: "100% Cotton",
    careInstructions: "Machine wash cold, tumble dry low. Wash inside out to preserve the illustration.",
    sizing: "Available in sizes S-XL. Classic fit, true to size.",
    features: ["Collaboration design", "Soft cotton", "Supports animal shelters", "Playful illustration"],
    donationInfo:
      "This collaboration piece donates 10% of its profit to support local animal shelters.",
    colors: ["#e67e22", "#ffffff"], // Orange (main), White (secondary)
    image: "img/photo14.png"
  },
  {
    id: 10,
    name: "Shelter Dog Collab Hoodie",
    price: 65,
    animal: "Street Dog",
    type: "collab",
    description:
      "Cozy collab hoodie celebrating rescue dogs and shelter heroes.",
    detailedDescription: "A warm and cozy hoodie created in collaboration with local animal shelters. Features a heartwarming design celebrating rescue dogs and the dedicated shelter workers who care for them. Made from premium cotton blend fabric with a soft fleece interior for ultimate comfort.",
    materials: "80% Cotton, 20% Polyester",
    careInstructions: "Machine wash cold, tumble dry low. Wash inside out to preserve the design.",
    sizing: "Available in sizes S-XL. Relaxed fit for comfort.",
    features: ["Fleece-lined interior", "Collaboration design", "Supports shelters", "Comfortable fit"],
    donationInfo:
      "This collaboration piece donates 10% of its profit to support local animal shelters.",
    colors: ["#2980b9", "#000000"], // Blue (main), Black (secondary)
    image: "img/photo15.png"
  }
];

// =========================
// CART STATE (front-end)
// =========================

let cart = [];

// Load from localStorage
function loadCart() {
  try {
    const stored = localStorage.getItem("wildcare_cart");
    if (stored) {
      cart = JSON.parse(stored);
    } else {
      cart = [];
    }
  } catch (err) {
    console.error("Error loading cart:", err);
    cart = [];
  }
}

// Save to localStorage
function saveCart() {
  localStorage.setItem("wildcare_cart", JSON.stringify(cart));
}

// Add item to cart
function addToCart(productId, quantity = 1) {
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  saveCart();
  alert("Item added to cart.");
}

// Update quantity
function updateCartQuantity(productId, newQty) {
  const item = cart.find((i) => i.productId === productId);
  if (!item) return;
  item.quantity = newQty <= 0 ? 1 : newQty;
  saveCart();
}

// Remove item
function removeFromCart(productId) {
  cart = cart.filter((item) => item.productId !== productId);
  saveCart();
}

// Get full cart with product details
function getCartWithDetails() {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        ...item,
        product
      };
    })
    .filter((entry) => entry.product); // safety
}

// =========================
// PRODUCT PAGE RENDERING
// =========================

function getProductFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  if (!idParam) return null;
  const id = parseInt(idParam, 10);
  if (isNaN(id)) return null;
  return products.find((p) => p.id === id) || null;
}

function renderProductPage(product) {
  const nameEl = document.getElementById("productName");
  const descEl = document.getElementById("productDescription");
  const priceEl = document.getElementById("productPrice");
  const donationEl = document.getElementById("donationInfo");
  const imgEl = document.querySelector(".product-main-img");
  const colorBox = document.querySelector(".color-box");

  if (!nameEl || !descEl || !priceEl || !donationEl) return;

  nameEl.textContent = product.name;
  descEl.textContent = product.description;
  priceEl.textContent = `$${product.price.toFixed(2)}`;
  donationEl.textContent = product.donationInfo;

  // Populate detailed information
  const detailedDescEl = document.getElementById("detailedDescription");
  const materialsEl = document.getElementById("materialsInfo");
  const careEl = document.getElementById("careInstructions");
  const sizingEl = document.getElementById("sizingInfo");
  const featuresListEl = document.getElementById("featuresList");

  if (detailedDescEl && product.detailedDescription) {
    detailedDescEl.textContent = product.detailedDescription;
  }

  if (materialsEl && product.materials) {
    materialsEl.textContent = product.materials;
  }

  if (careEl && product.careInstructions) {
    careEl.textContent = product.careInstructions;
  }

  if (sizingEl && product.sizing) {
    sizingEl.textContent = product.sizing;
  }

  if (featuresListEl && product.features && Array.isArray(product.features)) {
    featuresListEl.innerHTML = "";
    product.features.forEach(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      featuresListEl.appendChild(li);
    });
  }

  // Display image file names for main image and color variants
  const mainImageFileEl = document.getElementById("mainImageFile");
  const variantImagesFileEl = document.getElementById("variantImagesFile");
  
  if (product.image) {
    const pathParts = product.image.split('/');
    const filename = pathParts[pathParts.length - 1];
    const baseName = filename.replace(/\.[^/.]+$/, "");
    const extension = filename.substring(filename.lastIndexOf('.'));
    
    // Show main image file name
    if (mainImageFileEl) {
      mainImageFileEl.textContent = filename;
    }
    
    // Show color variant file names
    if (variantImagesFileEl) {
      if (product.colors && product.colors.length > 1) {
        const variantFiles = [];
        for (let i = 1; i < product.colors.length; i++) {
          variantFiles.push(`${baseName}-${i}${extension}`);
        }
        variantImagesFileEl.textContent = variantFiles.join(', ');
      } else {
        variantImagesFileEl.textContent = "No color variants (single color product)";
        variantImagesFileEl.style.color = "#999";
      }
    }
  }

  // Helper function to get image path for a specific color index
  function getImageForColorIndex(index) {
    if (!product.image) return product.image;
    
    // Extract base filename (e.g., "img/photo3.jpg" -> "photo3")
    const pathParts = product.image.split('/');
    const filename = pathParts[pathParts.length - 1];
    const baseName = filename.replace(/\.[^/.]+$/, ""); // Remove extension
    const extension = filename.substring(filename.lastIndexOf('.'));
    const directory = pathParts.slice(0, -1).join('/');
    
    // Index 0 = main color (original image)
    // Index 1+ = sub colors (baseName-1, baseName-2, etc.)
    if (index === 0) {
      return product.image; // Original image
    } else {
      // Special case: photo6-2 should use .png instead of .jpeg
      let variantExtension = extension;
      if (baseName === "photo6" && index === 2) {
        variantExtension = ".png";
      }
      const newFilename = `${baseName}-${index}${variantExtension}`;
      return directory ? `${directory}/${newFilename}` : newFilename;
    }
  }

  if (imgEl) {
    imgEl.src = product.image;
    imgEl.alt = product.name;
  }

  if (colorBox && product.colors && product.colors.length > 0) {
    colorBox.innerHTML = "";
    product.colors.forEach((color, index) => {
      const dot = document.createElement("span");
      dot.className = "color-dot";
      dot.style.background = color;
      dot.setAttribute("data-color-index", index);
      dot.setAttribute("title", `Color ${index + 1}`);
      
      // Add click handler to change image
      dot.addEventListener("click", () => {
        if (imgEl) {
          const newImageSrc = getImageForColorIndex(index);
          imgEl.src = newImageSrc;
          
          // Add visual feedback - highlight selected color
          colorBox.querySelectorAll(".color-dot").forEach((d) => {
            d.classList.remove("color-dot-selected");
          });
          dot.classList.add("color-dot-selected");
        }
      });
      
      colorBox.appendChild(dot);
    });
    
    // Set first color as selected by default
    const firstDot = colorBox.querySelector(".color-dot");
    if (firstDot) {
      firstDot.classList.add("color-dot-selected");
    }
  }

  // Add to cart button
  const addBtn = document.getElementById("addToCartBtn");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      addToCart(product.id, 1);
    });
  }
}

// =========================
// CART PAGE RENDERING
// =========================

function renderCartPage() {
  const tbody = document.getElementById("cartBody");
  const emptyMsg = document.getElementById("emptyCartMessage");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartItemCount");

  if (!tbody || !totalEl || !countEl) return;

  const cartDetails = getCartWithDetails();

  tbody.innerHTML = "";

  if (cartDetails.length === 0) {
    if (emptyMsg) emptyMsg.style.display = "block";
    totalEl.textContent = "$0";
    countEl.textContent = "0";
    return;
  } else {
    if (emptyMsg) emptyMsg.style.display = "none";
  }

  let total = 0;
  let totalItems = 0;

  cartDetails.forEach((entry) => {
    const { productId, quantity, product } = entry;
    const subtotal = product.price * quantity;
    total += subtotal;
    totalItems += quantity;

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td class="cart-product-name">${product.name}</td>
      <td>${product.animal}</td>
      <td>$${product.price}</td>
      <td>
        <input
          type="number"
          min="1"
          value="${quantity}"
          class="cart-qty-input"
          data-id="${productId}"
        />
      </td>
      <td>$${subtotal}</td>
      <td>
        <button class="cart-remove-btn" data-id="${productId}">
          Remove
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  totalEl.textContent = `$${total}`;
  countEl.textContent = `${totalItems}`;
}

// =========================
// DOMContentLoaded
// =========================

console.log("✅ script.js parsed successfully, waiting for DOM...");

document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ DOMContentLoaded event fired!");
  console.log("Current page:", window.location.href);
  
  // Always load cart first
  loadCart();

  const path = window.location.pathname;

  // ----------------------------------------
  // PRODUCT PAGE (sproduct.html)
  // ----------------------------------------
  if (path.endsWith("sproduct.html")) {
    const product = getProductFromUrl();
    if (product) {
      renderProductPage(product);
    } else {
      const nameEl = document.getElementById("productName");
      if (nameEl) {
        nameEl.textContent = "Product not found";
      }
    }
  }

  // ----------------------------------------
  // CART PAGE (cart.html)
  // ----------------------------------------
  if (path.endsWith("cart.html")) {
    renderCartPage();

    const tbody = document.getElementById("cartBody");
    if (tbody) {
      // Quantity change
      tbody.addEventListener("input", (e) => {
        if (e.target.classList.contains("cart-qty-input")) {
          const id = parseInt(e.target.getAttribute("data-id"), 10);
          const newQty = parseInt(e.target.value, 10);
          if (!isNaN(id) && !isNaN(newQty)) {
            updateCartQuantity(id, newQty);
            renderCartPage();
          }
        }
      });

      // Remove button
      tbody.addEventListener("click", (e) => {
        if (e.target.classList.contains("cart-remove-btn")) {
          const id = parseInt(e.target.getAttribute("data-id"), 10);
          if (!isNaN(id)) {
            removeFromCart(id);
            renderCartPage();
          }
        }
      });
    }
  }

  // ----------------------------------------
  // CHECKOUT BUTTON – SEND ORDER TO ASP.NET API
  // ----------------------------------------
  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutFeedback = document.getElementById("checkoutFeedback");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", async () => {
      // Clear previous feedback
      if (checkoutFeedback) {
        checkoutFeedback.textContent = "";
        checkoutFeedback.className = "checkout-feedback";
      }

      // 1) Empty cart check
      if (!cart || cart.length === 0) {
        if (checkoutFeedback) {
          checkoutFeedback.textContent = "Your cart is empty.";
          checkoutFeedback.className = "checkout-feedback error";
        } else {
          alert("Your cart is empty.");
        }
        return;
      }

      // 2) Get and validate customer information
      const customerNameInput = document.getElementById("customerName");
      const customerEmailInput = document.getElementById("customerEmail");

      if (!customerNameInput || !customerEmailInput) {
        if (checkoutFeedback) {
          checkoutFeedback.textContent = "Customer information fields not found.";
          checkoutFeedback.className = "checkout-feedback error";
        } else {
          alert("Customer information fields not found.");
        }
        return;
      }

      const customerName = customerNameInput.value.trim();
      const customerEmail = customerEmailInput.value.trim();

      // Validate customer information
      if (!customerName || customerName.length === 0) {
        if (checkoutFeedback) {
          checkoutFeedback.textContent = "Please enter your full name.";
          checkoutFeedback.className = "checkout-feedback error";
        } else {
          alert("Please enter your full name.");
        }
        customerNameInput.focus();
        return;
      }

      if (!customerEmail || customerEmail.length === 0) {
        if (checkoutFeedback) {
          checkoutFeedback.textContent = "Please enter your email address.";
          checkoutFeedback.className = "checkout-feedback error";
        } else {
          alert("Please enter your email address.");
        }
        customerEmailInput.focus();
        return;
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(customerEmail)) {
        if (checkoutFeedback) {
          checkoutFeedback.textContent = "Please enter a valid email address.";
          checkoutFeedback.className = "checkout-feedback error";
        } else {
          alert("Please enter a valid email address.");
        }
        customerEmailInput.focus();
        return;
      }

      // 3) Prepare payload for API
      const payload = {
        customerName: customerName,
        customerEmail: customerEmail,
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      };

      try {
        // 3) Order oluştur
        const response = await fetch("http://localhost:5089/api/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Order failed:", errorText);
          alert("Order failed. Status: " + response.status);
          return;
        }

        const data = await response.json();
        
        if (checkoutFeedback) {
          checkoutFeedback.textContent = `Order created successfully! Order ID: ${data.orderId}. Processing payment...`;
          checkoutFeedback.className = "checkout-feedback success";
        } else {
          alert("Order created! Order ID: " + data.orderId);
        }

        // 4) Ödeme hook'u - dummy payment
        const cartDetails = getCartWithDetails();
        let totalAmount = 0;
        cartDetails.forEach((entry) => {
          totalAmount += entry.product.price * entry.quantity;
        });

        try {
          await fetch("http://localhost:5089/api/payments", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              orderId: data.orderId,
              paymentMethod: "CreditCard",
              amount: totalAmount,
              transactionCode: "TEST-" + Date.now(),
              paymentStatus: "Paid"
            })
          });
        } catch (err) {
          console.error("Payment hook failed:", err);
          // Payment hook failure is non-critical, continue
        }

        // 5) Clear cart and form, then refresh
        cart = [];
        saveCart();
        
        // Clear form fields
        if (customerNameInput) customerNameInput.value = "";
        if (customerEmailInput) customerEmailInput.value = "";
        
        if (path.endsWith("cart.html")) {
          renderCartPage();
        }
        
        // Show success message and optionally redirect
        if (checkoutFeedback) {
          checkoutFeedback.textContent = `Order #${data.orderId} has been placed successfully! Total: $${totalAmount.toFixed(2)}`;
          checkoutFeedback.className = "checkout-feedback success";
        }
      } catch (err) {
        console.error(err);
        const errorMessage = err.message || "Unexpected error while sending order to the server.";
        if (checkoutFeedback) {
          checkoutFeedback.textContent = errorMessage;
          checkoutFeedback.className = "checkout-feedback error";
        } else {
          alert("Unexpected error while sending order to the server.");
        }
      }

    });
  }

  // ----------------------------------------
  // SHOP PAGE - UPDATE PRODUCT IMAGES AND VIEW DETAILS BUTTONS (shop.html)
  // ----------------------------------------
  if (path.endsWith("shop.html")) {
    // Update all product images and color counts to use data from products array
    const productCards = document.querySelectorAll(".product-card-large");
    productCards.forEach((card) => {
      const viewDetailsBtn = card.querySelector(".btn-view-details");
      if (viewDetailsBtn) {
        const productId = viewDetailsBtn.getAttribute("data-product-id");
        if (productId) {
          const product = products.find((p) => p.id === parseInt(productId));
          if (product) {
            // Update image
            if (product.image) {
              const img = card.querySelector("img");
              if (img) {
                img.src = product.image;
                img.alt = product.name;
              }
            }
            
            // Update color count in product-meta
            const metaEl = card.querySelector(".product-meta");
            if (metaEl && product.type === "wild") {
              const colorCount = product.colors ? product.colors.length : 0;
              if (colorCount === 1) {
                metaEl.textContent = "Available in 1 color";
              } else {
                metaEl.textContent = `Available in ${colorCount} colors`;
              }
            }
            // Note: Collab products keep their "10% of profits donated" text
          }
        }
      }
    });

    // View details button handlers
    const viewDetailsButtons = document.querySelectorAll(".btn-view-details");
    viewDetailsButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const productId = button.getAttribute("data-product-id");
        if (productId) {
          window.location.href = `sproduct.html?id=${productId}`;
        }
      });
    });
  }

  // ----------------------------------------
  // CONTACT FORM (contact.html)
  // ----------------------------------------
  const contactForm = document.getElementById("contactForm");
  const feedbackEl = document.getElementById("contactFeedback");

  if (contactForm && feedbackEl) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name")?.value.trim();
      const email = document.getElementById("email")?.value.trim();
      const message = document.getElementById("message")?.value.trim();

      if (!name || !email || !message) {
        feedbackEl.textContent = "Please fill in all fields.";
        feedbackEl.style.color = "#c0392b";
        return;
      }

      feedbackEl.textContent =
        "Thank you for your message. This form is part of a demo and will be connected to a database or email service in the final version.";
      feedbackEl.style.color = "#24563a";

      contactForm.reset();
    });
  }

    // ----------------------------------------
  // LOGIN FORM (login.html)
  // ----------------------------------------
  const loginForm = document.getElementById("loginForm");
  const loginFeedback = document.getElementById("loginFeedback");
  const customerBtn = document.getElementById("customerBtn");
  const adminBtn = document.getElementById("adminBtn");
  const fullNameGroup = document.getElementById("fullNameGroup");
  const phoneGroup = document.getElementById("phoneGroup");
  const adminPasswordGroup = document.getElementById("adminPasswordGroup");
  const emailLabel = document.getElementById("emailLabel");
  const submitBtn = document.getElementById("submitBtn");
  const loginNote = document.getElementById("loginNote");

  // Current login role (default: customer)
  let currentRole = "customer";

  // Function to switch between customer and admin login
  function switchLoginType(role) {
    if (!customerBtn || !adminBtn) return;
    
    currentRole = role;

    if (role === "customer") {
      // Update buttons
      customerBtn.classList.add("active");
      adminBtn.classList.remove("active");

      // Show/hide fields
      if (fullNameGroup) fullNameGroup.style.display = "block";
      if (phoneGroup) phoneGroup.style.display = "block";
      if (adminPasswordGroup) adminPasswordGroup.style.display = "none";

      // Update labels and button text
      if (emailLabel) emailLabel.textContent = "Email Address";
      const emailInput = document.getElementById("email");
      if (emailInput) {
        emailInput.placeholder = "you@example.com";
        emailInput.type = "email";
      }
      if (submitBtn) submitBtn.textContent = "Sign In as Customer";
      if (loginNote) {
        loginNote.textContent =
          "Don't have an account? Your customer account will be created automatically on first login.";
      }

      // Clear admin password
      const adminPasswordInput = document.getElementById("adminPassword");
      if (adminPasswordInput) adminPasswordInput.value = "";
    } else {
      // Update buttons
      adminBtn.classList.add("active");
      customerBtn.classList.remove("active");

      // Show/hide fields
      if (fullNameGroup) fullNameGroup.style.display = "none";
      if (phoneGroup) phoneGroup.style.display = "none";
      if (adminPasswordGroup) adminPasswordGroup.style.display = "block";

      // Update labels and button text
      if (emailLabel) emailLabel.textContent = "Username";
      const emailInput = document.getElementById("email");
      if (emailInput) {
        emailInput.placeholder = "Enter your username";
        emailInput.type = "text";
      }
      if (submitBtn) submitBtn.textContent = "Sign In as Admin";
      if (loginNote) {
        loginNote.textContent =
          "Admin login requires valid credentials. Please contact your administrator if you need access.";
      }

      // Clear customer fields
      const fullNameInput = document.getElementById("fullName");
      const phoneInput = document.getElementById("phone");
      if (fullNameInput) fullNameInput.value = "";
      if (phoneInput) phoneInput.value = "";
    }

    // Clear feedback
    if (loginFeedback) {
      loginFeedback.textContent = "";
      loginFeedback.className = "login-feedback";
    }
  }

  // Initialize with customer login view
  if (customerBtn && adminBtn) {
    switchLoginType("customer");

    // Add click handlers for toggle buttons
    customerBtn.addEventListener("click", () => switchLoginType("customer"));
    adminBtn.addEventListener("click", () => switchLoginType("admin"));
  }

  if (loginForm && loginFeedback) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const role = currentRole;

      const fullName = document.getElementById("fullName")?.value.trim();
      const email = document.getElementById("email")?.value.trim();
      // Normalize phone: remove + sign, whitespaces, and other formatting characters
      const phone = document.getElementById("phone")?.value.trim().replace(/[\s+()-]/g, "");
      const adminPassword = document
        .getElementById("adminPassword")
        ?.value.trim();

      // Clear previous feedback
      loginFeedback.textContent = "";
      loginFeedback.className = "login-feedback";

      try {
        if (role === "customer") {
          // Basit validation
          if (!fullName || !email || !phone) {
            loginFeedback.textContent = "Please fill in all customer fields.";
            loginFeedback.className = "login-feedback error";
            return;
          }

          const payload = {
            fullName,
            email,
            phone
          };

          const response = await fetch(
            "http://localhost:5089/api/customers/login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(payload)
            }
          );

          if (!response.ok) {
            const errorText = await response.text();
            console.error("Customer login failed:", errorText);
            loginFeedback.textContent =
              "Login failed. Please check your details.";
            loginFeedback.className = "login-feedback error";
            return;
          }

          const data = await response.json();

          // Store customer info in localStorage
          // Handle both camelCase and PascalCase property names
          localStorage.setItem(
            "wildcare_customer",
            JSON.stringify({
              customerId: data.customerId || data.CustomerID,
              fullName: data.fullName || data.FullName,
              email: data.email || data.Email,
              phone: data.phone || data.Phone
            })
          );
          localStorage.removeItem("wildcare_admin");

          loginFeedback.textContent = "Login successful! Redirecting...";
          loginFeedback.className = "login-feedback success";

          setTimeout(() => {
            window.location.href = "orders.html";
          }, 1000);
        } else if (role === "admin") {
          // Admin login
          if (!email || !adminPassword) {
            loginFeedback.textContent =
              "Please enter username (email field) and admin password.";
            loginFeedback.className = "login-feedback error";
            return;
          }

          const payload = {
            username: email,
            password: adminPassword
          };

          const response = await fetch(
            "http://localhost:5089/api/admin/login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(payload)
            }
          );

          if (!response.ok) {
            const errorText = await response.text();
            console.error("Admin login failed:", errorText);
            loginFeedback.textContent =
              "Admin login failed. Please check your username/password.";
            loginFeedback.className = "login-feedback error";
            return;
          }

          const data = await response.json();

          localStorage.setItem(
            "wildcare_admin",
            JSON.stringify({
              adminId: data.adminId,
              username: data.username,
              role: data.role
            })
          );
          localStorage.removeItem("wildcare_customer");

          loginFeedback.textContent = "Admin login successful! Redirecting...";
          loginFeedback.className = "login-feedback success";

          setTimeout(() => {
            window.location.href = "admin.html";
          }, 1000);
        }
      } catch (err) {
        console.error(err);
        loginFeedback.textContent =
          "Connection error. Please try again later.";
        loginFeedback.className = "login-feedback error";
      }
    });
      // ----------------------------------------

    // ----------------------------------------
  // ADMIN DASHBOARD (admin.html)
  // ----------------------------------------
  if (window.location.pathname.endsWith("admin.html")) {
    console.log("ADMIN DASHBOARD JS ACTIVE");

    const adminOrdersBody = document.getElementById("adminOrdersBody");
    const adminMessage = document.getElementById("adminMessage");

    if (!adminOrdersBody || !adminMessage) {
      console.error("Admin dashboard elements not found in DOM.");
      return;
    }

    const adminStored = localStorage.getItem("wildcare_admin");
    if (!adminStored) {
      console.warn("No admin info in localStorage. Redirecting to login.");
      window.location.href = "login.html";
      return;
    }

    const admin = JSON.parse(adminStored);
    adminMessage.textContent = `Logged in as ${admin.username} (${admin.role})`;

    fetch("http://localhost:5089/api/orders")
      .then((res) => {
        console.log("Admin orders status:", res.status);
        if (!res.ok) throw new Error("Failed to load orders");
        return res.json();
      })
      .then((orders) => {
        console.log("Admin orders data:", orders);

        if (!orders || orders.length === 0) {
          adminOrdersBody.innerHTML =
            `<tr><td colspan="6">No orders found.</td></tr>`;
          return;
        }

        adminOrdersBody.innerHTML = "";
        orders.forEach((o) => {
          const orderDate = new Date(o.orderDate || o.OrderDate);
          const formattedDate = orderDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
          });
          const formattedTime = orderDate.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit"
          });

          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td class="order-id">#${o.orderId || o.OrderId}</td>
            <td class="order-date">
              <div class="date-text">${formattedDate}</div>
              <div class="time-text">${formattedTime}</div>
            </td>
            <td>${o.customerName || o.CustomerName || ""}</td>
            <td>${o.customerEmail || o.CustomerEmail || ""}</td>
            <td>${(o.totalAmount || o.TotalAmount).toFixed(2)} ₺</td>
            <td>${o.itemCount || o.ItemCount}</td>
          `;
          adminOrdersBody.appendChild(tr);
        });
      })
      .catch((err) => {
        console.error("Admin orders error:", err);
        adminMessage.textContent =
          "Could not load admin orders. Please check the console.";
        adminOrdersBody.innerHTML =
          `<tr><td colspan="6">Error loading orders.</td></tr>`;
      });
      // End of orders fetch function (assumed function or event handler context)
    }
  }
});console.log("✅ script.js fully loaded, DOMContentLoaded listener attached");