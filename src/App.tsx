import{
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts';

function Item(){
    const data = [
        { x: 4.9, y: 2096.76 },
        { x: 4.3, y: 1448.88 },
        { x: 7.1, y: 7101.12 },
        { x: 7.2, y: 19457.04 },
        { x: 7.6, y: 19917 },
        { x: 5.8, y: 3381.6 },
        { x: 5.3, y: 1265.34 },
        { x: 7.2, y: 17168.505 },
        { x: 4.4, y: 870.84 },
        { x: 4.6, y: 5354.82 },
        { x: 2.9, y: 572.88 },
        { x: 3, y: 989.04 },
        { x: 6.3, y: 3985.71 },
        { x: 6.9, y: 5567.235 },
        { x: 4.7, y: 3484.68 },
        { x: 5.5, y: 5453.933333 },
        { x: 8, y: 20190.78 },
        { x: 8, y: 23400.04 },
        { x: 6.8, y: 7557.99 },
        { x: 3.9, y: 1490.52 },
        { x: 6.2, y: 2673.642857 },
        { x: 7.9, y: 4618.062857 },
        { x: 8.5, y: 6901.466667 },
        { x: 7.1, y: 10493.955 },
        { x: 6.6, y: 9430.905 },
        { x: 7.2, y: 19285.96 },
        { x: 5.7, y: 1875.24 },
        { x: 8.4, y: 17496.51 },
        { x: 7.5, y: 4430.76 },
        { x: 6.8, y: 3835.653333 },
        { x: 6.2, y: 7906.725 },
        { x: 7, y: 13842.99 },
        { x: 4.2, y: 1050.72 },
        { x: 7.9, y: 17310.195 },
        { x: 6.4, y: 18096.78857 },
        { x: 4.2, y: 2520.96 },
        { x: 7.1, y: 17099.55 },
        { x: 4.3, y: 1957.266667 },
        { x: 5.4, y: 1577.04 },
        { x: 6.5, y: 11507.565 },
        { x: 7, y: 3080.44 },
        { x: 6, y: 7828.08 },
        { x: 5.5, y: 6903.883636 },
        { x: 6.1, y: 1541.747368 },
        { x: 7.5, y: 16657.77 },
        { x: 7.3, y: 10645.24 },
        { x: 5.5, y: 1357.848 },
        { x: 5.8, y: 5215.04 },
        { x: 8.1, y: 18828.345 },
        { x: 6.6, y: 15437.595 },
        { x: 6.4, y: 14542.8 },
        { x: 3.7, y: 1492.68 },
        { x: 5.8, y: 1852.64 },
        { x: 4.9, y: 1868.72 },
        { x: 5.7, y: 2627.005714 },
        { x: 6.5, y: 3555.093333 },
        { x: 6.2, y: 1491.72 },
        { x: 5.1, y: 2558.28 },
        { x: 4.4, y: 653.04 },
        { x: 5.2, y: 908.64 },
        { x: 5.8, y: 6789.16 },
        { x: 7.7, y: 26182.275 },
        { x: 5.5, y: 6722.901818 },
        { x: 5.3, y: 2864.88 },
        { x: 5.3, y: 3077.28 },
        { x: 3.7, y: 574.2 },
        { x: 4.7, y: 903.3 },
        { x: 5.7, y: 3181.8 },
        { x: 4.9, y: 1922.64 },
        { x: 5.9, y: 4120.5 },
        { x: 8.3, y: 4148 },
        { x: 6.6, y: 7286.82 },
        { x: 3.8, y: 714.72 },
        { x: 3.8, y: 718.4 },
        { x: 5.3, y: 910.32 },
        { x: 7.1, y: 2419.2 },
        { x: 7.6, y: 18234.435 },
        { x: 8, y: 21877.71 },
        { x: 5.3, y: 1428.12 },
        { x: 7.8, y: 6250.36 },
        { x: 6.5, y: 4312.666667 },
        { x: 7, y: 2224.464 },
        { x: 6, y: 1463.856 },
        { x: 6.8, y: 6582.465882 },
        { x: 5.8, y: 9982.875 },
        { x: 6.8, y: 4938.52 },
        { x: 6, y: 3174.15 },
        { x: 5.6, y: 4629.908571 },
        { x: 5.6, y: 7647.195 },
        { x: 4.9, y: 946.52 },
        { x: 7.8, y: 17032.755 },
        { x: 7, y: 12174.765 },
        { x: 6.3, y: 7986.396923 },
        { x: 3.5, y: 850.08 },
        { x: 4.5, y: 1135.08 },
        { x: 6.7, y: 3410.893333 },
        { x: 5.4, y: 1177.68 },
        { x: 2.6, y: 936.36 },
        { x: 6.8, y: 4792.5 },
        { x: 5.1, y: 1497.03 },
        { x: 5.5, y: 3251.28 },
        { x: 6, y: 5242.666667 },
        { x: 2.5, y: 941.4 },
        { x: 5.1, y: 4129.68 },
        { x: 4.5, y: 1126.48 },
        { x: 7.3, y: 23127 },
        { x: 7, y: 7544.4 },
        { x: 6.1, y: 2231.4 },
        { x: 6.3, y: 3889.32 },
        { x: 5, y: 956.76 },
        { x: 4.1, y: 1768.56 },
    ]
    const m = 3291.578725;
    const b = -13099.14389;

    const lineData = data.map((point)=>({
        x: point.x,
        y: m * point.x + b,
    }))
    return(
        <div>
            <h1 style={{ marginTop: '50px' }}>Linear Regression - by Kim & Barrye</h1>
            <div style={{ width: '100%', maxWidth: 1000, margin: '0 auto' }}>
                <ScatterChart width={1000} height={750}>
                    <CartesianGrid/>
                    <XAxis type="number" dataKey="x"/>
                    <YAxis type="number" dataKey="y"/>
                    
                    <Tooltip/>
                    <Scatter data={data} fill="#0077ff"/>
                    <Scatter data={lineData} line fill="#ff0202"/>
                </ScatterChart>
            </div>
            <h2>Regression Line Formula: y = {m.toFixed(2)}x {b.toFixed(2)}</h2>
            <h2 style={{ marginTop: '30px' }}>Dataset Information</h2>
            <p>This dataset contains information about the average income and satisfaction levels of 111 countries.</p>
            <h2 style={{ marginTop: '30px' }}>Conclusion</h2>
            <p style={{ marginBottom: '50px' }}>This chart displays a positive correlation between the x and y values. The regression line indicates that the average income tends to increase with the average satisfaction of each country.</p>
        </div>
    )
}

export default Item;
