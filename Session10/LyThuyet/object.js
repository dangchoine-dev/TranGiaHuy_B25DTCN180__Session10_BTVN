// khai báo đối tượng
// const user = {
//     key: value
// }

const user = {
    userName: "Nguyễn Văn A",
    age: 25,
    isMarried: true,
    emall: "nva@gmail.com"
};

// 2. Thao tác đọc
//2.1 truy cập thông qua ký tự "."
console.log("userName: ", user.userName);
console.log("age: ", user.age);
console.log("email: ", user.emall);
console.log("address: ", user.address); // undefined

// 2.2. Truy cập thông qua ["key"]
user["full name: ", user["userName"]];

// 2.3. thai tác đọc tất cả thông tin trong 1 đối tượng
for (const key in user) {
    // console.log("key: ", key); 
    console.log("key - Value: ", key, user[key]);
}

// 2.4. lấy ra các key của đối tượng (trả về 1 mảng các key)
console.log("danh sách các key: ", object.keys(userO));
console.log("danh sách value: ", object.values(user));
console.log("danh sách key + value: ", object.entries(user));

console.log("user trươccs khi thêm: ", user);

// 3. thêm key: value vào đối tượng
user.dateOfbirth = "20/11/1995";
console.log("user sau khi thêm: ", user);

// 4. cập nhật đối tượng
user.userName + "Lê Vnaw B";
console.log("user sau khi cập nhật: ", user);

//5. Xóa key trong đối tượng: Dùng khi trường không cần thiết trước khi gửi dữ liệu trong form....
delete user.isMarried;

console.log("user sau khi xóa key: ", user);








