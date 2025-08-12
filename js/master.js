

var images = document.querySelectorAll("img");

var right = document.getElementById("right");
var left = document.getElementById("left");


var checkOutside = false;
var dragSource = null;


function attachImageEvents(img){
    
    img.addEventListener("dragstart", function(e){
        
        e.dataTransfer.setData("myimg", e.target.outerHTML);
        
        // e.dataTransfer.setData("from", e.target.parentElement.id);
        // console.log(e.dataTransfer.getData("myimg"));
        // console.log(e.target.outerHTML);
        dragSource = e.target.parentElement.id;
        // console.log(e.dataTransfer.getData("from"));
        // console.log(dragSource);
    });

    img.addEventListener("dragend", function(e){
        
        if(checkOutside){
            checkOutside = false;
            if(!(--img.dataset.stocke)){
                e.target.style.display = "none";
            } 
        }
    });
}

images.forEach((img)=> {
    attachImageEvents(img)
});

right.addEventListener("dragover",function(e){
    e.preventDefault();
});

right.addEventListener("dragleave",function(e){
    e.preventDefault();
});

right.addEventListener("dragenter", function(e){
    e.preventDefault();
});


left.addEventListener("dragleave",function(e){
    e.preventDefault();
});

left.addEventListener("dragenter", function(e){
    e.preventDefault();
});

left.addEventListener("dragover", function(e){
    e.preventDefault();
});


left.addEventListener("drop", function(e){
    e.preventDefault();
    checkOutside = true;

    var html = e.dataTransfer.getData("myimg");
    var tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    var newImg = tempDiv.firstChild;
    newImg.dataset.stocke = 1;  

    var imagesInLeft = document.querySelectorAll("#left img");
    
    var exist = false;
    imagesInLeft.forEach(function(child){
        if(child.getAttribute("src") === newImg.getAttribute("src") && child.dataset.stocke > 0){
            child.dataset.stocke++;
            exist = true;
        }
    });

    if(!exist){
        attachImageEvents(newImg); // Attach events to new image
        left.appendChild(newImg);  
    }
});

// DROP INTO RIGHT
right.addEventListener("drop", function(e){
    e.preventDefault();
    checkOutside = true;

    var html = e.dataTransfer.getData("myimg");
    var tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    var newImg = tempDiv.firstChild;
    newImg.dataset.stocke = 1;

    var imagesInRight = document.querySelectorAll("#right img");
    
    var exist = false;
    imagesInRight.forEach(function(child){
        if(child.getAttribute("src") === newImg.getAttribute("src") && child.dataset.stocke > 0){
            child.dataset.stocke++;
            exist = true;
        }
    });
    
    if(!exist) {
        attachImageEvents(newImg);
        right.appendChild(newImg);
    }
});