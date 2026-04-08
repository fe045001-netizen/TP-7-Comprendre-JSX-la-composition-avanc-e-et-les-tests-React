
function withTimestamp(WrappedComponent) {
  return function(props) {
    const now = new Date().toLocaleString();

    return (
      <div>
        <p> Rendu à : {now}</p>
        <WrappedComponent {...props} />
      </div>
    );
  };
}

export default withTimestamp;