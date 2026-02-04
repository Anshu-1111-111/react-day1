



// const element1=document.createElement('h1');
// element1.textContent='hello coder';
// element1.className='element';
// element1.id='first';
// element1.style.fontSize='33px';
// element1.style.backgroundColor='orange';
// element1.style.color='black';

// const { createElement } = require("react");

// const element2=document.createElement('h2');
// element2.textContent='strike is launched';
// element2.className='element';
// element2.id='second';
// element2.style.fontSize='32px';
// element2.style.backgroundColor='pink';
// element2.style.color='black';


// const React={
//     createElement:function(tag, attribute, children) {
//     const element = document.createElement(tag);
//     element.textContent = children;

//     for (const key in attribute) {
//         if(key=="style"){
//             Object.assign(element.style,attribute.style);
//         }
//         else{
//              element[key] = attribute[key];
//         }
//     }
//     return element;
// }
// }

// const element1 = createElement("h1", { className: "element", id: "first", style: { fontSize: "60px", backgroundColor: "orange", color: "green" } }, "hello coder army")

// const element2 = createElement("h2", { className: "element", id: "second",style:{fontSize:"50px",backgroundColor:"pink",color:"orange"}}, "strike is coming soon");

// const root = document.getElementById('root');
// root.append(element1);

// const root2 = document.getElementById('root');
// root2.append(element2)


// const React = {
//     createElement: function (tag, attribute, children) {
//         const element = document.createElement(tag);
//         element.textContent = children;

//         for (const key in attribute) {
//             if (key === "style") {
//                 Object.assign(element.style, attribute.style);
//             } else {
//                 element[key] = attribute[key];
//             }
//         }
//         return element;
//     }
// };

// const ReactDOM={
//     render:function(child,parent){
//         parent.append(child);
//     }
// }

//original React


const React = {

    createElement: function (type, props, children) {
        return {
            type: type,
            props: {
                ...props,
                children: children,
            }
        }
    }
}

// const reactElement = {
//     type: "h1",
//     props: {
//         className: "element",
//         id: "first",
//         style: {
//             fontSize: "60px",
//             backgroundColor: "orange",
//             color: "green"
//         },
//         children: "hello coder army"
//     }
// }

const ReactDOM = {
    render: function (reactElement, root) {

        root.innerHTML=" ";
        const element=document.createElement(reactElement.type);
        const { props } = reactElement;

        for (const key in props) {
            if (key == "style") {
                Object.assign(element.style, props.style);
            }
            else if (key == "childern") {
                element.textContent = props[key];
            }
            else {
                element[key] = props[key];
            }
        }

        root.append(element);
    }
}

const element1 = React.createElement(
    "h1",
    {
        className: "element",
        id: "first",
        style: {
            fontSize: "60px",
            backgroundColor: "orange",
            color: "green"
        }
    },
    "hello coder army"
);

const element2 = React.createElement(
    "h2",
    {
        className: "element",
        id: "second",
        style: {
            fontSize: "50px",
            backgroundColor: "pink",
            color: "orange"
        }
    },
    "strike is coming soon"
);
// console.log(element1);


const div=React.createElement('div',null,element1,element2);

const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(div);
//ReactDOM.render(element1,document.getElementById("root"));
//const root = document.getElementById("root");
// root.append(element1);
// root.append(element2);

//ReactDOM.render(element1,root);
//ReactDOM.render(element2,root);

