let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];

function showSquad(){
    alert("Danh Sách: ");
    squad.forEach(function(player){
        alert(`ID: ${player.id} - ${player.name} - ${player.position} - ${player.goals} bàn thắng.`);

    });
};

function addPlayer(){
    let name = prompt("Nhập tên cầu thủ: ");
    let goals = prompt("Nhập số bàn thắng: ");
    let position = prompt("Nhập vị trí (FW,MF,DF,GK)");

    let newPlayer = {
        id : squad.length + 1,
        name: name,
        goals : goals,
        position : position,
    };
    squad.push(newPlayer)
        alert(`Đã thêm cầu thủ: ${name}`);
}

function findPlayerById(){
    let id = Number(prompt("Nhập ID cầu thủ: "));
    let player = squad.find(function(p){
        return p.id === id;
    });
    if(player){
        alert(`Tìm thấy Cầu thủ mã id:${player.id} - ${player.name} - ${player.position} - ${player.goals}`)
    }else{
        alert("Không tìm thấy.")
    }
}

function updateGoals(){
    let id = Number(prompt("Nhập ID cầu thủ vừa ghi bàn: "));
    let player = squad.find(function(p){
        return p.id === id; 
    });
    if(player){
        player.goals += 1
        alert(`Đã cập nhật: ${player.name} hiện có ${player.goals} bàn thắng. `)
    }else{
        alert("Không tìm thấy cầu thủ.")
    }
} 

function deletePlayer(){
    let id = Number(prompt("Nhập ID cầu thủ cần xóa: "));
    let index = squad.findIndex(function(p){
        return p.id === id;
    });
    if(index !== -1){
        let removes = squad.splice(index, 1);
        alert(`Đã xóa: ${removes[0].name}`)
    }else{
        alert("Không tìm thấy cầu thủ!")
    }
}

let choice;
do{
    choice = Number(prompt(`=====QUẢN LÝ ĐỘI BÓNG=====
        1. Xem danh sách
        2. Thêm cầu thủ
        3. Tìm kiếm (theo ID)
        4. Cập nhật bàn thắng
        5. Xóa cầu thủ
        0. thoát`));
        if(choice === 0){
            alert("Thoát chương trình");
        }
        switch(choice){
            case 1:
                showSquad();
                break;
            case 2:
                addPlayer();
                break;
            case 3:
                findPlayerById();
                break;
            case 4:
                updateGoals();
                break;
            case 5:
                deletePlayer();
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
        }
}while(true);