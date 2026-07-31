//Write a set of reusable utility functions (e.g. for grouping or filtering data) in one file, and use them in another file via ES module imports/exports

//exported to module2.js


function calAverage(a,b){
    return a+b
}

// console.log(calAverage(1,2))

export{calAverage}