console.log("hello world");
let i=0;
while (i<3) {
    console.log(i);
    i++;
}
let friend=["altaf","hossain","rajiv","bijoy","munna"];
// for (let i = 0; i < friend.length; i++) {
//     const x = friend[i];
//     console.log("hello "+ x);
// }
for (const item of friend) {
    console.log("hello friend, "+ item);
}
let employee={
    name: "harry",
    salary: 20,
    channel: "chh",
}
for (const i in employee) {
        console.log("the " + i +" of employee is "+employee[i]);
}