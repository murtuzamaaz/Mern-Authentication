import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js';
import transporter from '../config/nodemailer.js';


export const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.json({ success: false, message: 'Missing Details' });
    } 

    try {
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new userModel({ name, email, password: hashedPassword });
        await user.save();

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

         const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:'Welome my friends',
            text:`Welcome to Website .Your account has been created with email id ${email}`
        }
        
        await transporter.sendMail(mailOptions);

        return res.json({ success: true });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const login =async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.json({success:false,message:"Email and password are required"})

    }

    try{
        const user =await userModel.findOne({email});
        if(!user){
            return res.json({success:false,message:"Invalid email"})

        }
        const isMatch =await bcrypt.compare(password,user.password);
        if(!isMatch){
             return res.json({success:false,message:"Invalid password"})
        }

        const token=jwt.sign({id:user._id},process.env
        .JWT_SECRET,{expiresIn:'7d'});

        res.cookie('token',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite: process.env.NODE_ENV==='production'? 'none':'strict',
            maxAge:7*24*60*60*1000,
        })
       
        return res.json({success:true,message:"Login Sucessful"});


    }
    catch(error){
         return res.json({success:false,message:error.message});
    }
}

export  const logout=async (req,res)=>{
    try{
        res.clearCookie('token',{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite: process.env.NODE_ENV==='production'? 'none':'strict',
        })
        return res.json ({success:true,message:'Logged Out'});
    }
    catch(error){
        return res.json({success:false,message:error.message});
    }
}

export const sendVerifyOtp = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await userModel.findById(userId);

    if (user.isAccountVerified) {
      return res.json({ success: false, message: "Account already verified" });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    user.verifyOTP = otp;
    user.verifyOTPExpireAt = Date.now() + 24 * 60 * 60 * 1000;

    await user.save();

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Account Verification OTP",
      text: `Your OTP is ${otp}. Verify your account using this OTP.`,
    //   html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace(
    //     "{{email}}",
    //     user.email
    //   ),
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Verification OTP sent to your email" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Verify the Email using the OTP
export const verifyEmail = async (req, res) => {
  

  try {
    const { userId,otp} = req.body;
  

    if (!userId || !otp) {
    return res.json({
      success: false,
      message: "Missing details",
    });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (user.verifyOTP === "" || user.verifyOTP !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (user.verifyOTPExpireAt < Date.now()) {
      return res.json({ success: false, message: "OTP Expired" });
    }

    user.isAccountVerified = true;
    user.verifyOTP = "";
    user.verifyOTPExpireAt = 0;

    await user.save();

    return res.json({ success: true, message: "Email verified successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const isAuthenticated = async (req, res) => {
  try {
    return res.json({ success: true });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const sendResetOtp=async (req,res)=>{
    
    try{
      const {email}=req.body;
      if(!email){
        return res.json({success:false,message:"Email is required"});
    }
        const user=await userModel.findOne({email});
        if(!user){
            return res.json({success:false,message:"user Doesnt exist "});
        }
        const otp = String(Math.floor(100000 + Math.random() * 900000));

    user.resetOTP = otp;
    user.resetOTPExpireAt = Date.now() + 15 * 60 * 60 * 1000;
     await user.save();

    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: "Account Password reset OTP",
      text: `Your OTP is ${otp}. Reset your password using the otp.`,
    //   html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace(
    //     "{{email}}",
    //     user.email
    //   ),
    };

    await transporter.sendMail(mailOptions); 
    return res.json({success:true,message:"OTP send to the mail"});  
    }
    catch(error){
        return res.json({success:false,message:error.message});
    }
}

//Reset user password
export const resetPassword=async (req,res)=>{
    const {email,otp,newPassword}=req.body;
    if(!email || !otp || !newPassword){
        return res.json({success:false,message:"Email OTp and new password are required"});

    }
    try{
        const user =await userModel.findOne({email});
        if(!user){
            return res.json({success:false,message:"User not found"});
        }
        if(user.resetOTP==="" || user.resetOTP!==otp){
            return res.json({success:false,message:"Invalid OTP"});
        }
        if(user.resetOTPExpireAt<Date.now()){
            return res.json({success:false,message:"OTP expired"});

        }
        const hashedPassword=await bcrypt.hash(newPassword,10);
        user.password=hashedPassword;
        user.resetOTP="";
        user.resetOTPExpireAt=0;
        await user.save();
        
         return res.json({success:true,message:"Password reset sucessfuly"});


    }
    catch(error){
        return res.json({success:false,message:error.message});
    }
}
