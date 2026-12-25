let students =[
    {
        id: 1,
        name:"Rahul Patil",
        email:"rahul@gamil.com",
        cource :"Mern stack",
        marks: 85,
        city : "pune",
        isActive: true,
    },
    {
        id :2,
        name:"Priya Sharma",
        email:"Priya@gamil.com",
        cource:"java",
        marks: 92,
        city : "mumbai",
        isActive: true,

    },
    {
        id :3,
        name:"Amit Deshmukh",
        email:"amit@gamil.com",
        cource:"python",
        marks:  68,
        city : "pune",
        isActive: false,
    },
     {
        id :4,
        name:"sneha joshi",
        email:"sneha@gamil.com",
        cource:"Mern Stack",
        marks:  75,
        city : "Nashik",
        isActive: true,
    },
     {
        id :5,
        name:"rohan shinde",
        email:"Rohan@gamil.com",
        cource:"java",
        marks:  56,
        city : "mumbai",
        isActive: true,
    },
     {
        id :6,
        name:"Neha Pawar",
        email:"neha@gamil.com",
        cource:"python",
        marks:  88,
        city : "pune",
        isActive: true,
    },

];

console.log(students);

let STUDENT_DATA = students.map((studentm) => {
    return {
        name: studentm.name,
        email: studentm.email,
        course: studentm.cource
    };
});
console.log( STUDENT_DATA);


let Mern_students=students.filter((student)=>{
    return student.cource.toLowerCase()==="mern stack";
}
)
console.log("students having mern course",Mern_students);

let Passsd_Students = students.filter((studentp)=>{
    return studentp.marks>75;   

    
}  
)
console.log("student having marks greater than 75", Passsd_Students )

let Student_having_id_3 = students.find((studentids)=>{
    return studentids.id === 3;
});

console.log("Studetn details are of id 3 :",Student_having_id_3);


let sorted =students.sort((id_1,id_2)=>{
    return id_1.id-id_2.id;
})
console.log("Sorted arrya :",sorted)

let upperCasearry=students.map((student_upper)=>{
    return student_upper.name.toUpperCase()
});

