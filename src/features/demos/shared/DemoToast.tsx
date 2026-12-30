function DemoToast({ message }: { message: string }) {
  return message ? <div className="demo-toast" role="status">{message}</div> : null
}

export default DemoToast
