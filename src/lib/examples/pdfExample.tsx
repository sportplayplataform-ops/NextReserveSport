export async function generateReservationPdf(reservation: any): Promise<Blob> {
  const { Document, Page, View, Text, StyleSheet, pdf } = await import('@react-pdf/renderer')

  const styles = StyleSheet.create({
    page: { padding: 40, fontSize: 12, fontFamily: 'Helvetica' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#059669' },
    section: { marginBottom: 20 },
    row: { flexDirection: 'row', marginBottom: 8 },
    label: { width: 120, fontWeight: 'bold', color: '#374151' },
    value: { flex: 1, color: '#111827' },
    qrPlaceholder: { width: 120, height: 120, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 30, marginBottom: 30 },
    qrText: { fontSize: 10, color: '#9ca3af' },
    footer: { position: 'absolute', bottom: 30, left: 0, right: 0, textAlign: 'center', fontSize: 10, color: '#9ca3af' },
  })

  const document = (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Comprobante de Reserva</Text>
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Empresa:</Text>
            <Text style={styles.value}>{reservation.company}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Jugador:</Text>
            <Text style={styles.value}>{reservation.player}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Fecha:</Text>
            <Text style={styles.value}>{reservation.date}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Hora:</Text>
            <Text style={styles.value}>{reservation.time}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Cancha:</Text>
            <Text style={styles.value}>{reservation.court}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Monto:</Text>
            <Text style={styles.value}>${reservation.amount}</Text>
          </View>
        </View>
        <View style={styles.qrPlaceholder}>
          <Text style={styles.qrText}>QR Code</Text>
        </View>
        <Text style={styles.footer}>NextReserveSport</Text>
      </Page>
    </Document>
  )

  const instance = pdf(document)
  const blob = await instance.toBlob()
  return blob
}
