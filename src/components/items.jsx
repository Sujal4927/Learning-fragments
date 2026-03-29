import styles from './item.module.css';

const Items = ({ foodItem, bought, handlerBuyButton }) => {

    return (
        <>
            <li className={`${styles['kg-item']} list-group-item ${bought && "active"}`} >
                <span className={styles['kg-span']}>{foodItem}</span>
                <button className={`${styles.button} btn btn-info`}
                    onClick={handlerBuyButton}
                >Buy</button>
            </li >
        </>
    );
}

export default Items;