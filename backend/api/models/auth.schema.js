import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const authschema = new mongoose.Schema({
    username: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

authschema.pre("save",async function(){
const salt=await bcrypt.gensalt(10);
this.password = await bcrypt.hash(this.password,salt);
})
authschema.methods.comparePassword = async function (password){
    return await bcrypt.compare (password, this.password);
};

const Auth = mongoose.model("Auth", authschema);

export default Auth;