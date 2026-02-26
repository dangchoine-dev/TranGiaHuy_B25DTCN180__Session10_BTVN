let choice = 0;

let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

const renderData = (squad) => {
  console.log("=== DANH SACH DOI BONG ===");
  squad.forEach((player) => {
    console.log(
      `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`
    );
  });
};

const addPlayer = (squad) => {
  const name = prompt("Nhap ten cau thu: ");
  const goals = +prompt("Nhap so ban thang: ");
  const position = prompt("Nhap vi tri: ");

  const id =
    squad.length > 0
      ? Math.max(...squad.map((p) => p.id)) + 1
      : 1;

  const newPlayer = { id, name, goals, position };

  squad.push(newPlayer);
  alert("Them cau thu thanh cong");
};

const findPlayer = (squad) => {
  const playerId = +prompt("Nhap ID can tim: ");
  const player = squad.find((p) => p.id === playerId);

  if (player) {
    console.log(
      `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`
    );
  } else {
    console.log("Khong tim thay cau thu");
  }
};

const updateGoals = (squad) => {
  const playerId = +prompt("Nhap ID cau thu vua ghi ban: ");
  const player = squad.find((p) => p.id === playerId);

  if (player) {
    player.goals += 1;
    console.log(
      `Da cap nhat: ${player.name} hien co ${player.goals} ban thang`
    );
  } else {
    console.log("Khong tim thay cau thu");
  }
};

const deletePlayer = (squad) => {
  const playerId = +prompt("Nhap ID cau thu can xoa: ");
  const index = squad.findIndex((p) => p.id === playerId);

  if (index !== -1) {
    const removed = squad.splice(index, 1);
    console.log(`Da xoa cau thu ${removed[0].name}`);
  } else {
    console.log("Khong tim thay cau thu");
  }
};

do {
  choice = Number(prompt(`
--- FOOTBALL MANAGER PRO ---

1. Xem doi hinh
2. Them cau thu
3. Tim kiem (theo ID)
4. Cap nhat ban thang
5. Xoa cau thu
0. Thoat
`));

  switch (choice) {
    case 1:
      renderData(squad);
      break;
    case 2:
      addPlayer(squad);
      break;
    case 3:
      findPlayer(squad);
      break;
    case 4:
      updateGoals(squad);
      break;
    case 5:
      deletePlayer(squad);
      break;
    case 0:
      alert("Thoat chuong trinh");
      break;
    default:
      alert("Lua chon khong hop le");
      break;
  }
} while (choice !== 0);