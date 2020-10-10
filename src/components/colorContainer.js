export default (props) => {

    let char = props

    char += (char >= 65 && char <= 90) ? 26 : 0

    console.log(char, props)

    if (char >= 48 && char <= 57) {
        return (char % 2 === 0) ? 'primary' : 'info'
    } else if (char >= 97 && char <= 110) {
        return (char % 2 === 0) ? 'success' : 'dark'
    } else if (char >= 111 && char <= 123) {
        return (char % 2 === 0) ? 'warning' : 'danger'
    } else {
        return 'light'
    }

}
