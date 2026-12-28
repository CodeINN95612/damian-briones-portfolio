---
company: CloudStudio
role: Junior Software Engineer
summary: Software bancario para cooperativas de ahorro y crédito de Ecuador.
location: Remoto · Ecuador
start: "2019-08"
end: "2023-07"
stack: [.NET, SQL, Entity Framework, DevExpress, Silverlight]
---

Empecé como pasante en agosto de 2019 y me contrataron unos dos meses después.
El producto era un sistema bancario para unas 30 cooperativas de ahorro y
crédito de Ecuador. Era una app vieja en .NET Framework, incluso usaba
Silverlight.

Los primeros tres años básicamente resolvía tickets: reportes con DevExpress,
mantenimiento de la base de datos y código en .NET y EF. También daba soporte
directo a unas diez de las cooperativas.

Algunos usuarios subían archivos con millones de registros, y guardarlos podía
tomar 30 minutos. Había una extensión para EF que arreglaba eso, pero era de
pago, así que escribí mi propia versión que guardaba los registros por lotes.
Bajó a unos 2 minutos. Para los usuarios que estaban lejos del servidor también
agregué un proceso en segundo plano.

Los reportes contables y financieros salían directamente de la base de datos de
producción y tomaban entre 5 y 10 minutos. Optimicé los procedimientos
almacenados y las consultas, y algunos bajaron a 30 segundos.

Algunas cooperativas compraron el código para manejar el sistema por su cuenta,
así que capacité a sus equipos. Eso lo hice seis veces.
