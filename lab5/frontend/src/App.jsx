Codeshare logo
 ShareSign UpLog In

1
const User = () => {
2
  const data = {
3
    name: "Ramesh Mishra",
4
    age: 32,
5
    isAdmin: false,
6
    theme: "dark",
7
  };
8
​
9
  return (
10
    <>
11
      <h1>Name : {data.name}</h1>
12
      <h2>Age: {data.age}</h2>
13
    </>
14
  );
15
};
16
​
17
const Book = (props) => {
18
  return (
19
    <>
20
      <h1>Book Name: {props.name}</h1>
21
      <h2>Price: {props.price}</h2>
22
      <h3>Author: {props.author}</h3>
23
    </>
24
  );
25
};
26
​
27
function App() {
28
  const bookData = [
29
    {
30
      name: "Let Us Java",
31
      author: "Yashwant Kanitkar",
32
      price: 750,
33
    },
34
    {
35
      name: "Let Us React",
36
      author: "Vikash Kanitkar",
37
      price: 950,
38
    },
39
    {
40
      name: "Let Us NodeJs",
41
      author: "Suresh Kanitkar",
42
      price: 650,
43
    },
44
  ];
45
​
46
  return (
47
    <>
48
      <h1>Welcome to React</h1>
49
      <User />
50
      <Book name="let Us c" author="Yashwant Kanitkar" price="355" />
51
      <Book {...bookData} />
52
    </>
53
  );
54
}
55
​
56
export default App;




Netlify
One gateway for every AI model
px
Hide Ads
