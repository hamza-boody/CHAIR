

//   a.splice(1,3)
//   document.write(a)
//    document.write( `${a.push(4)}`)
//      document.write(` ${a.pop(4)}`)
//      document.write(`${a.unshift("atteya")}`)
//     document.write(` ${a.shift()}`)
//  a.splice(0,2,"yassin")
//    document.write(`${a.sort()}`)
//    document.write( `${a.reverse()}`)
//    document.write(`${a.includes("ahmed",1,4,)}`)
//   document.write(`${a.indexOf("ahmed")}`)
//    document.write(`${a.slice((l),1,4)}`)
  







// let numbers=[1,2,3,4,5,6]
// let evenNumbers=numbers.filter(num => num %2===0)
// console.log(evenNumbers)



// let arr1=["html","js","css"]
// let arr2=["English","german","french"]
// let arr3=arr1+arr2



//ForEach

// let colors=["red","yellow","blue"]

// colors.forEach((color,
//   index)=>{
//     console.log(index +":"+color)})



//    let fruits=["apple","kiwi","pinapple"];
//    for (let fruit of fruits){console.log(fruit);}




//   let numbers=[1,2,3,4]

//   let sum =numbers.reduce((acc,curr) => acc+curr,0)
//   console.log(sum)




// document.write("Original Array")
// let numbers =[10,20,30,40,50,]  





// for (let i=0; i<numbers.length;i++){

//     document.write(`<center>${numbers[i]}</center><br>`)
// }
// document.write("doublednumbers")
// let doublednumbers=[];
//      numbers.forEach(number => { 

//         doublednumbers.push(number * 2)
//      }





// )

// document.write(`<center>${doublednumbers}</center><br>`)






// document.write("Filter")

// let evenNumbers=numbers.filter(num => num > 15)
// document.write(`<center>${evenNumbers}</center><br>`)

// document.write("Reduce")

//  let sum =numbers.reduce((acc,curr) => acc+curr,0)
//  document.write(`<center>${sum}</center><br>`)

//  document.write("For Of")
//     for (const num of evenNumbers) {
//         document.write(`<center>${num}</center>`); // Print each number in the filtered array
//       }

let container=document.createElement("div")

document.body.appendChild(container)

function js() {

let card=document.createElement("div")

container.appendChild(card)





let title=document.createElement("h1")

card.appendChild(title)

let subtitle=document.createElement("h3")

card.appendChild(subtitle)

let img=document.createElement("img")

card.appendChild(img)

img.src="OIP.webp"



card.style.width="279px"
img.style.width="100%"
card.style.backgroundColor="rgb(214, 129, 0)"
card.style.color="white"
card.style.padding="10px"
card.style.display="inline-block"
card.style.marginLeft="40px"
card.style.marginBottom="20px"



let title1=document.createTextNode("chair")

let subtitle1=document.createTextNode("foldable")


title.appendChild(title1)

subtitle.appendChild(subtitle1)

    
}

//js()

for (let i = 0; i<2; i++) {
    js()
    
}