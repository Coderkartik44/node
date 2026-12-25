// import React from 'react';
// import productCard from './productCard';
// export default function App() {
//     var name="kartik";
//     return (
//         <div>
//             <h1>My App</h1>
//             <productCard Name={name} />
//         </div>
//     );
// }
// import React, { useState } from 'react';

// export default function App() {
//     var [count, updateCount] = useState(0);

//     return (
//         <div>
//             <h1>Counter Application</h1>

//             <p>{count}</p>

//             <button onClick={() => updateCount(count + 3)}>
//                 Increase
//             </button>

//             <button onClick={() => updateCount(count - 1)}>
//                 Decrease
//             </button>
//         </div>
//     );
// }

// import React, { useState } from 'react';

// export default function App() {

//     const [data, updateData] = useState([]);

//     async function ApiCall() {
//         let res = await fetch("https://dummyjson.com/products");

//         let content = await res.json();

//         console.log(content.products);

//         updateData(content.products);
//     }

//     return (
//         <div>
//             <button onClick={() => ApiCall()}>
//                 Fetch Data
//             </button>

//             {
//                 data.map((e) => {
//                     return (
//                         <article key={e.id}>
//                             <img 
//                                 src={e.thumbnail} 
//                                 alt={e.title} 
//                                 width="150"
//                             />
//                             <h3>{e.title}</h3>
//                             <p>Price: ${e.price}</p>
//                         </article>
//                     );
//                 })
//             }
//         </div>
//     );
// }

import React, { useState } from "react";

export default function App() {

  const [data, updateData] = useState([]);

  var ApiCall = async () => {
    let res = await fetch("https://dummyjson.com/products");

    let content = await res.json();

    console.log(content.products);

    updateData(content.products);
  };

  return (
    <div>
      <button onClick={() => ApiCall()}>
        Fetch Data
        </button>

      {data.map((e) => {
        return (
          <article key={e.id}>
            <img
              src={e.images[0]}
              alt={e.title}
              width="150"
            />

            <h3>{e.title}</h3>

            <p>{e.description}</p>

            <button>Buy Now</button>
          </article>
        );
      })}
    </div>
  );
}