function App() {

  let name = 'Rahul';
  let age = 21;

  let productname = "Wireless Mouse";
  let quantity = 3;
  let pricePerUnit = 499;

  let Students = [
    { id: 1, name: "kirshana", age: 20, ispresent: true },
    { id: 2, name: "Pavan", age: 21, ispresent: true },
    { id: 3, name: "Shree", age: 21, ispresent: false },
    { id: 4, name: "John", age: 22, ispresent: false },
    { id: 5, name: "Ankush", age: 23, ispresent: true }
  ];

  let firstName = "Amit";
  const lastName = "sharma";

  let P = 480000;
  let R = 4 / (12 * 100);
  let N = 1 * 12;
  const EMI = (P * R * (Math.pow(1 + R, N))) / (Math.pow(1 + R, N) - 1);

  let favouriteSubjectList = [
    { name: "Priya", FavouriteSubjects: ["Math", "Science", "English"] },
    { name: "Pavan", FavouriteSubjects: ["Math", "Sports", "Chess", "Java"] },
    { name: "raj", FavouriteSubjects: ["English", "history", "English"] },
    { name: "Ankush", FavouriteSubjects: ["Biology", "Chemistry"] },
    { name: "Kiran", FavouriteSubjects: ["Physics", "Maths"] }
  ]

  let employeeName = "suresh";
  let hra = 10000;
  let basic = 25000;
  const Total_Salary = basic + hra;


  let itemName = "Smart Phone";
  let price = 20000;
  let discount = 10;
  const Final_Price = price - (price * discount / 100);


  let order = {
    orderId: "ORD1234",
    customerName: "Meena",
    items: [
      { itemName: "Book", itemPrice: 500, quantity: 2 },
      { itemName: "Pen", itemPrice: 50, quantity: 10 },
      { itemName: "Bag", itemPrice: 800, quantity: 1 },
      { itemName: "Notebook", itemPrice: 200, quantity: 3 }
    ]
  };
  let Total_Salary_for_order = 0;
  order.items.forEach(item => {
    Total_Salary_for_order += item.itemPrice * item.quantity;
  })





  let weather = [
    { id: 21, city: "mumbai", temperature: 34 },
    { id: 22, city: "delhi", temperature: 30 },
    { id: 23, city: "bangalore", temperature: 28 },
    { id: 25, city: "chennai", temperature: 35 }
  ];

  return (
    <>
      <h1>Task 1 React-JS</h1>
      <hr />
      <h2>1. Students Greeting...</h2>

      <p>name:{name}</p>
      <p>Age :{age}</p>
//=============================================================================
      <h2>2. Product Price Calculation...</h2>
      <p>Product Name: {productname}</p>

      <p>quantity : {quantity}</p>
      <p>Price Per Unit: {pricePerUnit}</p>
      <hr />
      <p>Total Price :{quantity * pricePerUnit}</p>
//=============================================================================
      <h2>3. Conditional Attendance Status...</h2>
      <p>{
        Students.map((std) => (
          <p>Name: {std.name} , Is Presend : {std.ispresent ? "Present" : "Absent"}</p>
        ))}</p>
//=============================================================================
      <h2>4. Full Name Formatting...</h2>
      <p>FirstName: {firstName}</p>
      <p>LastName: {lastName}</p>
      <hr />
      <p>FullName: {firstName + " " + lastName}</p>
//=============================================================================
      <h2>5. Loan EMI Display</h2>
      <p> loanAmount : {P}</p>
      <p>interestRate per Year : {R}</p>
      <p>Tenure Years : {N}</p>
      <hr />
      <p>Total Emi : {EMI}</p>
//=============================================================================
      <h2>6. Favorite Subjects List...</h2>
      <ul>
        {favouriteSubjectList.map((student) => (
          <li key={student.name}>
            {student.name} := {student.FavouriteSubjects.join(", ")}
          </li>
        ))}
      </ul>
//=============================================================================
      <h2>7. Employee Salary Breakdown...</h2>
      <p>EmployeeName : {employeeName}</p>
      <p>Basic Salary: {basic}</p>
      <p>HRA : {hra}</p>
      <hr />
      <p>Total Salary : {Total_Salary}</p>
//=============================================================================
      <h2>8. Product Discounted Price...</h2>
      <p>Item : {itemName}</p>
      <p>Price : {price}</p>
      <p>Discount : {discount}</p>
      <hr />
      <p>Final Price : {Final_Price}</p>
//=============================================================================
      <h2>9. Online Order Summary...</h2>
      <p>Order id : {order.orderId}</p>
      <p>Customer Name : {order.customerName}</p>

      <p>Total Items  : {order.items.length}</p>
      <p>Total Price : {Total_Salary_for_order}</p>
      <hr />

//=============================================================================
      <h2>10. Weather Report...</h2>
      <p>City : {weather.map((city) => (
        <div>
          <p>{city.city}</p>
          <p>Temperature in Celcious: {(city.temperature + " ")}</p>

          <p>Temperature in Fahrenheit : {(city.temperature * 9 / 5) + 32 + " "}</p>
          <hr />
        </div>
      ))},
      </p>



    </>
  )
}

export default App;