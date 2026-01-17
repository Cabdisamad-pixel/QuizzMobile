import React, { use } from "react";
import EditProfileStyle from "./EditProfile.module.css";
import profileImg from "../../../../Assets/user.jpg"; // ku beddel sawirkaaga
import Select from "react-select";
import countryList from "react-select-country-list";
import useInput from "../../../../Hooks/input";
import { useDispatch, useSelector } from "react-redux";
import { authSliceActions } from "../../../../store/Auth/authSlice";

const EditProfile = () => {

  const Auth = useSelector(state => state.auth);

  const dispath  = useDispatch()
  
  const options  = countryList().getData()

  const{input : name, inputHandler: onChangeName, resetHandler: nameReset, } = useInput(()=>{});
  const{input : email, inputHandler: onChangeEmail, resetHandler: emailReset, } = useInput(()=>{});
  const{input : password, inputHandler: onChangePassword, resetHandler: PasswordReset, } = useInput(()=>{});
  const{input : phone, inputHandler: onChangePhone, resetHandler: phoneReset, } = useInput(()=>{});

  // console.log(name,email,phone,password);

  const submittButtoValid = name || phone || email || password 

  const onConfirm = () => {

    const foundedUser = Auth.users.find((user)=>{
      return user.id === Auth.currentUser.id
    })
    console.log(foundedUser);

    let updatedInfo ={}

    if(name.trim() != 0 ||''){
      updatedInfo = {...updatedInfo,name:name}
      console.log(updatedInfo);
      
    }
    if(phone.trim() != 0 ||''){
      updatedInfo = {...updatedInfo,phone:phone}
      console.log(updatedInfo);
      
    }
    if(email.trim() != 0 ||''){
      updatedInfo = {...updatedInfo,email:email}
      console.log(updatedInfo);
      
    }
    if(password.trim() != 0 ||''){
      updatedInfo = {...updatedInfo,password:password}
      console.log(updatedInfo);
      
    }
    
    dispath(authSliceActions.updatingUserInfo({updatedInfo, id: Auth.currentUser.id}))
    

  }
  
  return (
    <div className={EditProfileStyle.container}>
      <div className={EditProfileStyle.header}>
        <span className={EditProfileStyle.backArrow}>←</span>
        <h2>Edit Profile</h2>
      </div>

      <div className={EditProfileStyle.avatarWrapper}>
        <img src={profileImg} alt="Profile" className={EditProfileStyle.avatar} />
        <div className={EditProfileStyle.cameraIcon}>📷</div>
      </div>

      <form className={EditProfileStyle.form}>
        <label>Name</label>
        <input type="text" onChange={onChangeName} value={name} />

        <label>Email</label>
        <input type="email"  onChange={onChangeEmail} value={email}/>

        <label>Password</label>
        <input type="password" onChange={onChangePassword} value={password} />

        <label>Phone Number</label>
        <input type="tell" onChange={onChangePhone} value={phone}/>
        <Select options={options} />

        <button type="button" onClick={onConfirm} disabled={!submittButtoValid} className={EditProfileStyle.saveBtn}>
          Save changes
        </button>
      </form>
    </div>
  );
};

export default EditProfile;
