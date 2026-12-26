# TechFaRo OS

## Descargar la ISO
En GitHub: pestaña Actions > "Construir ISO" > última ejecución en verde > Artifacts > `techfaro-os`.
Descargar el ZIP y extraer `techfaro-os.iso` (hay que iniciar sesión; el archivo vence a los 90 días,
se regenera con "Run workflow").

## Grabar el USB
Con Rufus (se borra todo el pendrive). Si ofrece "tamaño de partición persistente",
asignale espacio para que se guarden tus cambios.

## Primer arranque
- Usuario `techfaro`, contraseña `live`, con permisos de administrador.
- Las herramientas están en el icono "Herramientas TechFaRo" de la barra.
- Memtest86+ está en el menú de arranque.
- Quien tenga el USB tiene acceso total a los discos de la PC: cuidalo como una llave.
  Usalo solo en equipos propios o con permiso del dueño.
