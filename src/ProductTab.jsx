
import './Product.css'
import Product from './Product'

function ProductTab()
{  let Quality = ["High Quality", "high tech", "Best in class", "durable", "long lasting"];
    let specifications = {spec1:"Value 1", spec2:"Value 2", spec3:"Value 3"};
    return (
        <div className="product-tab">
           <Product title="Product 1" description="This is the first product." featured={Quality} specifications={specifications.spec1} price={15000} />
           <Product title="Product 2" description="This is the second product." featured={Quality} specifications={specifications.spec2} price={8000} />
           <Product title="Product 3" description="This is the third product." featured={Quality} specifications={specifications.spec3} price={12000} />
        </div>
    )
}

export default ProductTab