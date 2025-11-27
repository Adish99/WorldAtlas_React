export const Contact=()=>{

const handleSubmit=(formData)=>{
    console.log(formData.entries())
    const formInputData=Object.fromEntries(formData.entries());
    console.log(formInputData);
}

    return(
        <section className="section-contact">
   <h2 className="container-title">Contact Us</h2>
   <div className="contact-wrapper container">
   <form action={handleSubmit}>
    <input type="text" className="form-control" placeholder="Enter your Name here" name="username" required autoComplete="off"/>
     <input type="email" className="form-control" placeholder="Enter your Email here" name="email" required autoComplete="off"/>
  <textarea name="message" className="form-control" placeholder="Enter your message" autoComplete="off" required rows={10} ></textarea>
   <button value="send">Send</button>
   </form>
    </div>
        </section>
    )
}