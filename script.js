function startApp(){
    alert("Welcome To Company Website");
}


let products = [];


let productForm = document.getElementById("productForm");



if(productForm){

    productForm.addEventListener("submit", function(e){

        e.preventDefault();

        let productName = document.getElementById("productName").value;

        let quality = document.getElementById("quality").value;

        let price = document.getElementById("price").value;

        let product = {
            productName: productName,
            quality: quality,
            price: price
        };

        products.push(product);

        let productList = document.getElementById("productList");

        let li = document.createElement("li");

        li.innerHTML =
        "Product Name: " + product.productName +
        " | Quality: " + product.quality +
        " | Price: " + product.price;

        productList.appendChild(li);

        alert("Product Saved");

        productForm.reset();

        console.log(products);

    });

}



let registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(e){

        e.preventDefault();

        let companyName =
        document.getElementById("companyName").value;

        let companyEmail =
        document.getElementById("companyEmail").value;

        let password =
        document.getElementById("password").value;

        if(companyName && companyEmail && password){

            alert("Login Success");

            window.location.href = "home.html";

        }

    });

}