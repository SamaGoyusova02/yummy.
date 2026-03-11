const menulist = document.getElementById('menulist')
let datalist = [
    {"title" : 'Home'},
    {"title" : 'About'},
    {"title" : 'Menu'},
    {"title" : 'Events'},
    {"title" : 'Chefs'},
    {"title" : 'Gallery'},
    {"title" : 'Dropdown'},
    {"title" : 'Contact'},
]
datalist.map(item =>{
    menulist.innerHTML += `
                <li class="text-[#5f6265] font-[500] border-b-3 border-transparent hover:border-b-[#ce1212] hover:text-black duration-300 ease-in-out">${item.title}</li>

    `
})
const menu1 = document.getElementById('menu1')
const menu2 = document.getElementById('menu2')
let menudata1 = [
    {
        "img" : 'img/menu-item-1.png',
        "menutitle" : 'Magnam Tiste',
        "text" : 'Lorem, deren, trataro, filede, nerada' ,
        "price" : '$5.95'
    } ,
    {
        "img" : 'img/menu-item-2.png',
        "menutitle" : 'Aut Luia',
        "text" : 'Lorem, deren, trataro, filede, nerada' ,
        "price" : '$14.95'
    } ,

    {
        "img" : 'img/menu-item-3.png',
        "menutitle" : 'Est Eligendi',
        "text" : 'Lorem, deren, trataro, filede, nerada' ,
        "price" : '$8.95'
    } 
]
menudata1.map(item => {
    menu1.innerHTML += `
         <div  data-aos="zoom-in"   data-aos-duration="1500" class="flex flex-col justify-center items-center gap-1 ">
                <img class="w-[45%] hover:scale-[1.05] duration-300 ease-in-out" src="${item.img}" alt="menu-item-1"/>
                <p class="text-2xl text-[#37373f] font-[500]">${item.menutitle}</p>
                <p class="text-[#909294] font-[500] text-[1em]">${item.text}</p>
                <p class="text-[#ce1212] font-[700] text-3xl">${item.price}</p>
            </div>
    `
})
let menudata2 = [
     {
        "img" : 'img/menu-item-4.png',
        "menutitle" : 'Eos Luibusdam',
        "text" : 'Lorem, deren, trataro, filede, nerada' ,
        "price" : '$12.95'
    } ,
     {
        "img" : 'img/menu-item-5.png',
        "menutitle" : 'Eos Luibusdam',
        "text" : 'Lorem, deren, trataro, filede, nerada' ,
        "price" : '$12.95'
    } ,
     {
        "img" : 'img/menu-item-6.png',
        "menutitle" : 'Laboriosam Direva',
        "text" : 'Lorem, deren, trataro, filede, nerada' ,
        "price" : '$9.95'
    } 
]
menudata2.map(item => {
    menu2.innerHTML += `
         <div data-aos="zoom-in"   data-aos-duration="1500" class="flex flex-col justify-center items-center gap-1 ">
                <img class="w-[45%] hover:scale-[1.05] duration-300 ease-in-out" src="${item.img}" alt="menu-item-1"/>
                <p class="text-2xl text-[#37373f] font-[500]">${item.menutitle}</p>
                <p class="text-[#909294] font-[500] text-[1em]">${item.text}</p>
                <p class="text-[#ce1212] font-[700] text-3xl">${item.price}</p>
            </div>
    `
})
 const slidercontainer = document.getElementById('slidercontainer')
 let sliderdata = [
    {
        "slidertext" : ' Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.' ,
        "name" : 'Saul Goodman' ,
        "field" : 'Ceo & Founder',
        "img" : 'img/testimonials-1.jpg'
    } ,
     {
        "slidertext" : ' Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.' ,
        "name" : 'Sara Wilsson' ,
        "field" : 'Designer',
        "img" : 'img/testimonials-2.jpg'
    } ,
     {
        "slidertext" : 'Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim. ' ,
        "name" : 'Jena Karlis' ,
        "field" : 'Store Owner',
        "img" : 'img/testimonials-3.jpg'
    } , 
     {
        "slidertext" : ' Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim. ' ,
        "name" : 'John Larson' ,
        "field" : 'Ceo & Founder',
        "img" : 'img/testimonials-4.jpg'
    }
 ]
 sliderdata.map(item =>{
    slidercontainer.innerHTML += `
             <swiper-slide data-aos="flip-left"  data-aos-duration="1500" class="bg-[#f2f2f2] border border-l-3 border-transparent border-l-[#ce1212] ml-1">
                            <div class="flex flex-col lg:flex-row justify-between px-3 lg:pl-8 items-center">
                                 <div>
                                   <p class="text-[#313539] italic text-[1.1em]"> <i class="fa-solid fa-quote-right rotate-[180deg] text-[#e08282]"></i>${item.slidertext}<i class="fa-solid fa-quote-right text-[#e08282]"></i></p>
                                    <p class="text-2xl font-[Amatic_SC] text-#37373f pt-4">${item.name}</p>
                                    <p class="text-md font-[Amatic_SC] text-#37373f">${item.field}</p>
                                    <p class="text-[#ffc107] pt-1.5"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></p>
                                 </div>
                                <div><img class=" rounded-[50%]" src="${item.img}" alt="testimonials-1"/></div>
                            </div>
                    </swiper-slide>
    `
 })
 
 let chefsdata = [
    {
        "img": 'img/chefs-1.jpg',
        "imgfigure" : 'img/team-shape.png' ,
        "title" : 'Walter White', 
        "work": 'Master Chef',
        "about" : 'Velit aut quia fugit et et. Dolorum ea voluptate vel tempore tenetur ipsa quae aut. Ipsum exercitationem iure minima enim corporis et voluptate.'
    },
     {
        "img": 'img/chefs-2.jpg',
        "imgfigure" : 'img/team-shape.png' ,
        "title" : 'Sarah Jhonson', 
        "work": 'Patissier',
        "about" : 'Quo esse repellendus quia id. Est eum et accusantium pariatur fugit nihil minima suscipit corporis. Voluptate sed quas reiciendis animi neque sapiente.'
    } ,
     {
        "img": 'img/chefs-3.jpg',
        "imgfigure" : 'img/team-shape.png' ,
        "title" : 'William Anderson', 
        "work": 'Cook',
        "about" : 'Vero omnis enim consequatur. Voluptas consectetur unde qui molestiae deserunt. Voluptates enim aut architecto porro aspernatur molestiae modi.'
    }
 ]
 const chefscontainer = document.getElementById('chefscontainer')
 chefsdata.map(item =>{
    chefscontainer.innerHTML += `
        <div data-aos="zoom-in" data-aos-duration="1500" class=" w-full lg:max-w-[400px] overflow-hidden  shadow-[0_0_20px_#e3dad1] pb-6 relative group hover:scale-[1.05] duration-300 ease-in-out">
                        <div class="relative overflow-hidden">
                            <img  class=" w-full lg:max-w-[400px] " src="${item.img}" alt="chefs-1"/>
                            <img class="absolute w-full lg:max-w-[400px] z-10 bottom-0 "  src="${item.imgfigure}" alt="team"/>
                        </div>
                        <p class="px-2 text-[#37373f] font-[700] text-center text-2xl">${item.title}</p>
                        <p class="text-[#909294] text-center pt-1">${item.work}</p>
                        <p class="text-[#636669] italic text-center px-2 pt-3">${item.about}</p>
                        <ul class=" cheficons flex flex-col gap-3 bg-[#fefaf5] w-[46px] p-3 justify-center items-center rounded-[10px] absolute top-0 right-[-100%]">
                                <li><i class="fa-brands fa-x-twitter text-[#636669] text-2xl"></i></li>
                                <li><i class="fa-brands fa-square-facebook text-[#636669] text-2xl"></i></li>
                                <li><i class="fa-brands fa-instagram text-[#636669] text-2xl"></i></li>
                                <li><i class="fa-brands fa-linkedin-in text-[#636669] text-2xl"></i></li>
                            </ul>
                    </div>
    `
 })

 