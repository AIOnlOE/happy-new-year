        {scene === 'fire' && (
          <section className="relative -mx-4 overflow-hidden text-center sm:mx-0 sm:rounded-[2rem]">
            <div className="relative min-h-[70dvh] bg-gradient-to-b from-[#1a0510] via-red-950 to-[#2a0a12]">
              <Fireworks auto={isNY} still={still} />
              <div className="pointer-events-none relative z-10 px-4 pt-14">
                <IconRow />
                <h2 className="font-display text-glow-gold mt-5 text-4xl font-bold sm:text-6xl">{isNY ? 'Chúc mừng năm mới, Thu Phương! 🎉' : 'Bầu trời pháo hoa 🎆'}</h2>
                <p className="mx-auto mt-4 max-w-md text-amber-100/90">Chạm vào bầu trời để bắn pháo hoa. {isNY ? 'Năm mới rồi, chúc Phương một năm thật rực rỡ!' : 'Giao thừa pháo sẽ tự nổ, giờ tập bắn trước nè.'}</p>
              </div>
            </div>
            <div className="mx-auto mt-5 max-w-lg px-4 sm:px-0"><Lixi /></div>
          </section>
        )}
        {scene === 'letter' && (
          <section className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-5xl">💌 Một phong thư nhỏ</h2>
            {!opened ? (
              <button onClick={() => setOpened(true)} className="group mx-auto mt-10 block" aria-label="Mở phong thư">
                <span className="relative flex h-52 w-80 max-w-[85vw] items-center justify-center rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br from-red-700 to-red-900 shadow-2xl transition group-hover:scale-[1.03]">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-4xl font-bold text-red-800 shadow-lg">福</span>
                </span>
                <span className="mt-4 block font-semibold text-amber-200">Bấm để mở thư nè Phương</span>
              </button>
            ) : (
              <article className="polaroid-paper mx-auto mt-8 max-w-xl rounded-2xl p-6 text-left leading-relaxed shadow-2xl sm:p-8">
                <p className="font-bold">Gửi Phương,</p>
                <p className="mt-3">Năm mới tới rồi. Tớ không giỏi nói mấy câu sến súa, nên tớ code hẳn một cái web Tết này thay lời chúc — dân marketing kiêm lập trình nó vậy đó.</p>
                <p className="mt-3">Chúc Phương năm 2027 học kế toán thật nhẹ nhàng, sổ cái cuộc đời lúc nào cũng dư niềm vui, nhận lì xì mỏi tay và cười nhiều hơn chu môi. Cảm ơn Phương vì đã là một người bạn rất đặc biệt trong năm qua.</p>
                <p className="mt-3">Không cần đáp lại gì đâu. Phương vui là tớ vui rồi. Chúc mừng năm mới! 🧧</p>
                <p className="mt-4 text-right font-semibold">— người bạn hay trêu Phương</p>
              </article>
            )}
            <div className="relative mt-10 inline-block">
              {hearts.map((id, i) => <span key={id} className="tet-heart-pop pointer-events-none absolute -top-2 text-2xl" style={{ left: `${18 + i * 9}%` }}>💗</span>)}
              <button onClick={hug} className="rounded-full bg-gradient-to-r from-rose-500 to-red-600 px-8 py-4 text-lg font-bold text-white shadow-xl">🤗 Ôm cái nào</button>
              {hugs > 0 && <p className="mt-3 font-semibold text-rose-200">Đã ôm online {hugs} lần. Ôm thật thì để dành dịp khác nha 😳</p>}
            </div>
          </section>
        )}
      </main>
      <Chibi />
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-amber-300/25 backdrop-blur" style={{ backgroundColor: 'rgba(42,10,18,.92)' }}>
        <div className="mx-auto flex max-w-2xl justify-between px-2 py-2">
          {NAV.map(([s, label]) => (
            <button key={s} onClick={() => setScene(s)} aria-current={scene === s} className={`rounded-full px-2.5 py-2 text-[12px] font-semibold sm:px-4 sm:text-sm ${scene === s ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white' : 'text-amber-100/80'}`}>{label}</button>
          ))}
        </div>
      </nav>
      {lightbox >= 0 && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal onClick={() => setLightbox(-1)}>
          <figure className="polaroid-paper max-h-full w-full max-w-md overflow-auto rounded-xl p-3 pb-4" onClick={e => e.stopPropagation()}>
            <img src={PHOTOS[lightbox].src} alt={PHOTOS[lightbox].alt} className="max-h-[68dvh] w-full rounded bg-black/5 object-contain" />
            <figcaption className="mt-3 text-center">
              <p className="font-semibold">{PHOTOS[lightbox].cap}</p>
              <p className="mt-1 text-sm text-stone-600">{PHOTOS[lightbox].note}</p>
            </figcaption>
            <div className="mt-3 flex justify-between">
              <button className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white" onClick={() => setLightbox((lightbox + PHOTOS.length - 1) % PHOTOS.length)}>← Trước</button>
              <button className="rounded-full bg-stone-700 px-4 py-2 text-sm font-bold text-white" onClick={() => setLightbox(-1)}>Đóng ✕</button>
              <button className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white" onClick={() => setLightbox((lightbox + 1) % PHOTOS.length)}>Sau →</button>
            </div>
          </figure>
        </div>
      )}
    </div>
  );
}
