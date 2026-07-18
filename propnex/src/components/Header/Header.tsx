import { FiBell } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";


const Header = () => {


const navigate = useNavigate();


const userInfo = JSON.parse(
localStorage.getItem("userInfo") || "{}"
);



const [followUps,setFollowUps] =
useState<any[]>([]);


const [showNotifications,setShowNotifications] =
useState(false);


const [notificationRead,setNotificationRead] =
useState(false);





const loadNotifications = async()=>{


try{


const agency =
JSON.parse(
localStorage.getItem("agency") || "{}"
);



const res = await fetch(

`http://localhost:5000/api/leads?agencyCode=${agency?.code || ""}`

);



const data = await res.json();



const today =

new Date()
.toISOString()
.split("T")[0];




const pendingFollowUps =


data.filter(

(lead:any)=>

lead.followUp &&

!lead.followUpCompleted &&

new Date(lead.followUp)
.toISOString()
.split("T")[0] === today

);



const oldCount =

Number(
localStorage.getItem(
"followUpCount"
) || 0
);



if(
pendingFollowUps.length !== oldCount
){

setNotificationRead(false);


localStorage.setItem(

"followUpCount",

pendingFollowUps.length.toString()

);

}



setFollowUps(
pendingFollowUps
);



}
catch(error){

console.log(error);

}



};







useEffect(()=>{


loadNotifications();



const interval =

setInterval(()=>{

loadNotifications();

},30000);



return()=>clearInterval(interval);



},[]);









const clearAll = ()=>{


setFollowUps([]);


setNotificationRead(true);


localStorage.setItem(

"followUpCount",

"0"

);



};









return(


<header className="app-header">



<div className="logo">

<h2>
PropNex
</h2>

</div>





<div className="header-right">






<div
  className="avatar"
  onClick={() => navigate("/profile")}
  style={{ cursor: "pointer" }}
>


{

userInfo.photo ?


<img

src={
 userInfo.photo?.startsWith("http")
 ?
 userInfo.photo
 :
 `http://localhost:5000${userInfo.photo}`
}

alt="Profile"

className="avatar-img"

/>


:


userInfo.name?.charAt(0)

}


</div>








<button

className="logout-btn"

onClick={()=>{


localStorage.removeItem(
"userInfo"
);


window.location.href="/login";


}}

>

Logout

</button>









<div

className="bell-box"

onClick={()=>{


setShowNotifications(
!showNotifications
);


setNotificationRead(true);


}}

>



<FiBell />



{

followUps.length > 0 &&

!notificationRead &&


<span className="bell-count">

{followUps.length}

</span>


}



</div>









{

showNotifications &&


<div className="notification-box">



<h3>
📅 Today's Follow Ups
</h3>





<button

className="clear-btn"

onClick={(e)=>{


e.stopPropagation();


clearAll();


}}

>

Clear All

</button>







{

followUps.length === 0 ?


<p>
No Follow Ups
</p>



:


followUps.map(

(lead:any)=>(


<div

key={lead._id}

className="notification-item"

onClick={()=>{


navigate(
`/lead/${lead._id}`
);


setShowNotifications(false);


}}

>


<h4>

{lead.name}

</h4>


<p>
📞 {lead.phone}
</p>


<p>
🏠 {lead.property}
</p>



</div>


)

)



}







</div>



}







</div>



</header>


);


};



export default Header;