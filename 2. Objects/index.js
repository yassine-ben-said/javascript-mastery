                                     //  ===    Object Practice   ===

//  Creating an Array of Objects
const products = [
    {
        name : "laptop",
        price : 2500
    },
    {
        name : "Phone",
        price : 1200
    },
    {
        name : "Headphones",
        price : 150
    }
]

console.log(products[0])
console.log(products[2])

console.log(products[0].name)
console.log(products[2].price)

// Iterating through an array of objects
for (const product of products) {
    console.log(product)
    console.log(product.name);
    console.log(product.price);
}

console.log("==============")

// Method 2
products.forEach((product) => {
    console.log(`${product.name} : ${product.price}`)
})

// Using filter() with objects
const expensiveProducts = products.filter( (product) => product.price>1000)

console.log(expensiveProducts);

expensiveProducts.forEach((product) => {
    console.log(product.name);
})
