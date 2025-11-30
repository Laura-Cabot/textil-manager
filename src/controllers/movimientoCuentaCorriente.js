import { MovimientoCuenta, CuentaCorriente } from "../models/index.js";

// Registrar un movimiento: "debe" (suma deuda) o "paga" (resta deuda)
export const registrarMovimiento = async (req, res) => {
  try {
    const { clienteId } = req.params;
    const { tipo, monto, descripcion } = req.body;

    if (!tipo || !monto) {
      return res.status(400).json({ message: "Faltan datos (tipo o monto)" });
    }

    if (tipo !== "debe" && tipo !== "paga") {
      return res.status(400).json({ message: "Tipo inválido. Debe ser 'debe' o 'paga'." });
    }

    // Buscar cuenta del cliente
    const cuenta = await CuentaCorriente.findOne({ where: { cliente_id: clienteId } });

    if (!cuenta) {
      return res.status(404).json({ message: "El cliente no tiene cuenta corriente creada" });
    }

    // Registrar movimiento
    const mov = await MovimientoCuenta.create({
      cliente_id: clienteId,
      tipo,
      monto,
      descripcion: descripcion || "",
      negocioId: cuenta.negocioId,
      usuarioId: req.usuario?.id || null
    });

    // Actualizar saldo
    const numMonto = Number(monto);

    if (tipo === "debe") {
      cuenta.saldo += numMonto;
    } else {
      cuenta.saldo -= numMonto;
      if (cuenta.saldo < 0) cuenta.saldo = 0;
    }

    await cuenta.save();

    res.status(201).json({
      message: "Movimiento registrado",
      movimiento: mov,
      saldo: cuenta.saldo
    });

  } catch (error) {
    console.error("Error en movimiento:", error);
    res.status(500).json({ message: "Error al registrar movimiento", error: error.message });
  }
};

// Obtener todos los movimientos del cliente
export const getMovimientosCliente = async (req, res) => {
  try {
    const { clienteId } = req.params;

    const movimientos = await MovimientoCuenta.findAll({
      where: { cliente_id: clienteId },
      order: [["createdAt", "DESC"]],
    });

    res.json(movimientos);

  } catch (error) {
    console.error("Error al obtener movimientos:", error);
    res.status(500).json({ message: "Error al obtener movimientos", error: error.message });
  }
};

// Obtener saldo del cliente
export const getSaldoCliente = async (req, res) => {
  try {
    const { clienteId } = req.params;

    const cuenta = await CuentaCorriente.findOne({
      where: { cliente_id: clienteId }
    });

    if (!cuenta) {
      return res.status(404).json({ message: "El cliente no tiene cuenta corriente creada" });
    }

    res.json({ saldo: cuenta.saldo });

  } catch (error) {
    console.error("Error al obtener saldo:", error);
    res.status(500).json({ message: "Error al obtener saldo", error: error.message });
  }
};

// Crear cuenta corriente para un cliente (solo si no existe)
export const crearCuentaCorriente = async (req, res) => {
  try {
    const { clienteId } = req.params;

    // ¿Ya tiene?
    const existe = await CuentaCorriente.findOne({
      where: { cliente_id: clienteId }
    });

    if (existe) {
      return res.status(400).json({ message: "El cliente ya tiene cuenta corriente" });
    }

    // Crear en cero
    const nueva = await CuentaCorriente.create({
      cliente_id: clienteId,
      negocioId: req.usuario.negocioId, // el negocio del usuario que la crea
      saldo: 0
    });

    res.status(201).json({
      message: "Cuenta corriente creada",
      cuenta: nueva
    });

  } catch (error) {
    console.error("Error al crear cuenta corriente:", error);
    res.status(500).json({ message: "Error al crear cuenta corriente" });
  }
};
