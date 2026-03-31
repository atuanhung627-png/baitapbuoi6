function ThongTin({ avatar, hovaten, donvicongtac }) {
  return (
    <section className="box">
      <img src={avatar} width="100" />
      <h3>{hovaten}</h3>
      <p>{donvicongtac}</p>
      <button> Xem Chi Tiet</button>
    </section>
  );
}

export { ThongTin };