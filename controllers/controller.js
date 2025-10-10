export const home = async (req,res) =>{
    try {
        res.render("home")
    } catch (error) {
        console.log(error)
    }
}

export const tester = async (req,res) =>{
    try {
        res.render("tester")
    } catch (error) {
        console.log(error)
    }
}


