export default function Step3Photos({ form, setForm }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setForm((f) => ({ ...f, image: url }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>3. फ़ोटो अपलोड करें</h3>
      <label
        style={{
          border: '2px dashed #9fc99b',
          borderRadius: 16,
          padding: 28,
          textAlign: 'center',
          background: '#f5faf4',
          cursor: 'pointer',
          fontWeight: 700,
          color: '#087d28',
        }}
      >
        📷 फ़ोटो चुनने के लिए क्लिक करें
        <input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
      </label>
      {form.image && (
        <img src={form.image} alt="Preview" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 14 }} />
      )}
    </div>
  );
}

