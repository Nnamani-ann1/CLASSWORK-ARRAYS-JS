const equipmentList = ["laptop", "monitor", "keyboard", "mouse", "printer"]

equipmentList.push("scanner")
const removedItem = equipmentList.unshift("webcam")

const removedItem = equipmentList.shift()

const totalItem =equipmentList.length
const message = totalItem >= 7 ? "The lab is fully equipped." : "The lab needs more equipment."


console.log(totalItem)
console.log('Removed Item:', removedItem)
console.log('Current Equipment List:' + equipmentList.slice(0,-1), 'and ' + equipmentList.slice(-1))