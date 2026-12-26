var man = [
    {
        id: 1,
        name: "Quần short kaki nam",
        price: 200000,
        image: "https://imgs.search.brave.com/r_BR59-DcwwOQ8LfkGk9qoRuOgCdYA8Y5mvVG30odOM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9rcmlr/LnZuL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDI1LzEwLzIwMjUw/NDI4XzJGRElER1NJ/LTEud2VicA"
    },
    {
        id: 2,
        name: "Áo thun nam",
        price: 150000,
        image: "https://imgs.search.brave.com/Gj6EsCGcpAmRaqyRrGKF-ujhSPW0qm2k9ALkvzCrfDk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/aHN0YXRpYy5uZXQv/cHJvZHVjdHMvMTAw/MDM2MDAyMi9pY29u/MTI0OThfYjVjMTA5/NzljNjNlNGVjZDky/MWQ1ZTc3ZDUxY2Ew/N2ZfZ3JhbmRlLmpw/Zw"
    },
    {
        id: 3,
        name: "Áo vét nam",
        price: 300000,
        image: "https://imgs.search.brave.com/8v4PT_W6KMt_e6MxEQP7DfIdLfGSRZJskeLHnNywTYM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE1/MDg5NzgwMy9waG90/by9ob2xseXdvb2Qt/Y2FsaWZvcm5pYS1y/eWFuLWdvc2xpbmct/YXR0ZW5kcy10aGUt/bG9zLWFuZ2VsZXMt/cHJlbWllcmUtb2Yt/dW5pdmVyc2FsLXBp/Y3R1cmVzLXRoZS5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/ajRCOEN5MlByczVO/UUdISkFjNHhXUUhL/SFRsYVhFV2c3YWJv/V1huRmlLYz0"
    },
    {
        id: 4,
        name: "Đồ ngủ nam",
        price: 250000,
        image: "https://imgs.search.brave.com/DFwEBhz6HBnIdFD_ts-bRa9KzxuC6WzPF5PWVL2aXW4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzJjL2Ji/LzA0LzJjYmIwNGU3/ZWY5MjY2ZTFlNTdh/OWIwZTc1YmM1NTVm/LmpwZw"
    }
];
var women = [
    {
        id: 1,
        name: "Đồ thể thao nữ",
        price: 500000,
        image: "https://imgs.search.brave.com/AZ0TFWMzNxDazhx1Xxc8qzv8JkO8OcUtOqfOhq4owGg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNjA3/Mzg2OTcwL3Bob3Rv/L2hvbGx5d29vZC1z/Y3JlZW4tZ29kZGVz/cy11bWEtdGh1cm1h/bi1zdGFycy1pbi1r/aWxsLWJpbGwtdm9s/dW1lLTEtZGlyZWN0/ZWQtYnktcXVlbnRp/bi10YXJhbnRpbm8u/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PVM1YnFGNzhVcFVy/YWplUC1pd0tQR1Aw/dDJWZlllcmVzVGU0/NFhFZUowZDA9"
    },
    {
        id: 2,
        name: "Áo khoác nữ",
        price: 400000,
        image: "https://imgs.search.brave.com/YL6TjTXCn_TY_KP6st2ocokYnpu1oA9bVAiAJYrvRHc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9iaXp3/ZWIuZGt0Y2RuLm5l/dC8xMDAvNTAyLzcz/Ny9wcm9kdWN0cy9v/MWNuMDFlazdld3Qx/ZzNoNTBybWJmcTIw/MjAzNzAuanBnP3Y9/MTczMzk5NTUyOTcx/Nw"
    },
    {
        id: 3,
        name: "Áo phông nữ",
        price: 350000,
        image: "https://imgs.search.brave.com/UNJ4F9yqAMKzfuUmasaAu_2bW8CGQ5SpBPWtGXprFzA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb250/ZW50LnBhbmNha2Uu/dm4vd2ViLW1lZGlh/L2RkLzViLzJmLzU1/L2RiYTFhMzIwMzk1/NGNjODU5OWQ3MmYy/NWVlMTcwNGU3NGRi/MmFhYzkzOGQzNmZm/OTkwODc2MTQ5LXc6/MTAyNC1oOjEwMjQt/bDo3NjY2NzktdDpp/bWFnZS9qcGVnLmpw/ZWc"
    },
];
function ListProducts() {
    for (let i = 0; i < man.length; i++) {
        var demo = '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + man[i].image + '" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + '</h5>';
        demo += '<p class="card-text">' + man[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt hàng</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        document.getElementById("man").innerHTML += demo;
    }

    for (let i = 0; i < women.length; i++) {
        var demo = '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem;">';
        demo += '<img src="' + women[i].image + '" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + women[i].name + '</h5>';
        demo += '<p class="card-text">' + women[i].price + '</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt hàng</a>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        console.log(demo);
        document.getElementById("women").innerHTML += demo;
    }
}

function oder() {
    alert("Thank you for your order");
}