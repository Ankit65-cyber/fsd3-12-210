
const Product = (props) => {
    return (
        <div>
            <h2>{props.title}</h2>
            <p>Price: ${props.price}</p>
            <img
                src={props.thumbnail}
                width="100"
                alt={props.title}
            />
        </div>
    );
};

export default Product;
