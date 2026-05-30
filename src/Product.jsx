function Product({ title, description, featured,specifications,price })
{   
   const list = featured.map((item) => <li>{item}</li>);
   const styles={backgroundColor: price>=10000 ? 'lightgreen' : 'lightcoral', padding: '10px', borderRadius: '5px'};

    return (
        <div className="product" style={styles}>
            <h1>{title}</h1>
            <p>{description}</p>
            <h3>{list}</h3>
            <h4>Specifications: {specifications}</h4>
            <h4>Price: {price>=10000 ?<p>Discount: 10%</p> : <p>No discount available</p>}</h4>
        </div>
    )
}

export default Product