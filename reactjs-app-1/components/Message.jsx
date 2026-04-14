const ChildMessage = () => {
  return (
    <>
      <h4>I am a child Component coming from Message</h4>
    </>
  );
};

const Message = () => {
  const handleClickEvent = () => {
    console.log("Timer started");

    setTimeout(() => {
      console.log("AII AIAIAIAIAIIA");
    }, 700);
  };

  return (
    <>
      <h3>Welcome to Message Component</h3>
      <ChildMessage />
      <button onClick={handleClickEvent}>Click Me</button>
    </>
  );
};

export default Message;
