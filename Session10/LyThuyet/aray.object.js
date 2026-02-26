const products = [
    {
        id:1,
        productName: "Cam",
        price: 1000000,
    },
    {
        id:2,
        productName: "Xoài",
        price: 2000000,
    },
];

const formatCurrency = (price) => {
    return price.toLocaleString("it-IT", { style: "currency", currency: "VND"});
};

// Đọc dữ liệu
console.info("Danh sách sinh viên");
products.forEach((product) => {
    console.log(product);

    });

// Thêm dữ liệu vào mảng 
// Tạo đối tượng mới
const newProduct = {
    id: 1,
    productName: "Dưa hấu",
    price: 20000,
}

// cập nhật dữu liệu 
products[0].price = 123456;
console.info("danh sách sản phẩm sau khi ccapj nhật");
products.forEach((product) => {
    // Tên sản phẩm: Xoài - Giá: 100000
    console.log(
        `Teen sản phẩm: ${product.productName} - Giá: ${formatCurrency(product.price)}`,
    );
    
})
