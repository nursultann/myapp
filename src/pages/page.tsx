const MyPage = () => {
    let text : string = 'hello';
    console.log(text);
    let num : number = 10;
    console.log(num);
    let bool = true;
    console.log(bool);
    let name = 'John';
    let age = 30;

    function sum(a : number, b : number) : number {
        return a + b;
    }

    return (
        <div>
            <h1>MyPage</h1>
        </div>
    )
}
export default MyPage