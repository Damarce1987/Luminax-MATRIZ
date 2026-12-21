# Especificación de Seguridad: Lumina Bridge Nexus

## Invariantes de Datos
1. **Soberanía de Identidad**: Ninguna transacción o activo de la Bóveda puede ser leído o escrito por alguien que no sea el `ownerId` o `userId` verificado.
2. **Inmutabilidad de Transacciones**: Una transacción con estado `Settled` no puede ser modificada en su monto o tipo.
3. **Validación de ID**: Todos los IDs de documentos deben cumplir con el regex estándar de seguridad para evitar inyecciones.
4. **Cifrado Mandatorio**: Cualquier activo en `/vaults/` debe declarar un nivel de encriptación `Zero-Knowledge` o `Quantum-Resistant`.

## El "Dirty Dozen" (Payloads de Ataque)
*Intentos que serán bloqueados por las reglas:*
1. **Spoofing de Usuario**: Crear una transacción con `userId` de otro usuario.
2. **Escalada de Privilegios**: Intentar cambiar el `resonanceFilter` de un nodo que no te pertenece.
3. **Inyección de Payload**: Insertar un string de 1MB en el campo `description`.
4. **Modificación de Historial**: Cambiar el `amount` de una transacción ya liquidada (`Settled`).
5. **Lectura Blanket**: Intento de listar todos los nodos de enlace sin filtro de `ownerId`.
6. **Inyección de ID**: Usar un ID de documento con caracteres de escape para saltar reglas.
7. **Bypass de Verificación**: Escribir datos sin tener el email verificado en Firebase Auth.
8. **Shadow Field**: Agregar un campo `isAdmin: true` en el perfil de usuario o nodo.
9. **Desalineación Temporal**: Forzar un `timestamp` futuro para saltar validaciones de secuencia.
10. **Huérfano Relacional**: Crear un activo en la bóveda sin un hash de payload válido.
11. **Denial of Wallet**: Consultas recursivas pesadas en listas no indexadas.
12. **Tampering de Mirror**: Intentar desactivar el flag de encriptación en un proceso de Mirror activo.

## Test Runner (Draft)
Se ejecutará `firestore.rules.test.ts` para verificar que cada uno de estos 12 vectores retorne `PERMISSION_DENIED`.
