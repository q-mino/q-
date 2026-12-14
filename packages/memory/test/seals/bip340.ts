// BIP-340's test vectors, the rows with a secret key (0 to 3, 15 to 18): the
// specification's own, `bip-0340/test-vectors.csv` of bitcoin/bips at commit
// 200f9b26fe0a2f235a2af8b30c4be9f12f6bc9cb (20 Apr 2023), unchanged but for
// the case of the hexadecimal. The rows with no secret key (4 to 14) check a
// verifier, which the primitives port has not: who verifies an event of
// Nostr is its adapter's library (SEA-10). Each row: the secret key, its
// x-only public key, the auxiliary bytes, the message, the signature, in
// hexadecimal.

export interface Bip340Row {
  readonly index: number
  readonly secret_key: string
  readonly public_key: string
  readonly auxiliary: string
  readonly message: string
  readonly signature: string
}

export const the_rows_with_a_secret_key: readonly Bip340Row[] = [
  {
    index: 0,
    secret_key: '0000000000000000000000000000000000000000000000000000000000000003',
    public_key: 'f9308a019258c31049344f85f89d5229b531c845836f99b08601f113bce036f9',
    auxiliary: '0000000000000000000000000000000000000000000000000000000000000000',
    message: '0000000000000000000000000000000000000000000000000000000000000000',
    signature:
      'e907831f80848d1069a5371b402410364bdf1c5f8307b0084c55f1ce2dca8215' +
      '25f66a4a85ea8b71e482a74f382d2ce5ebeee8fdb2172f477df4900d310536c0',
  },
  {
    index: 1,
    secret_key: 'b7e151628aed2a6abf7158809cf4f3c762e7160f38b4da56a784d9045190cfef',
    public_key: 'dff1d77f2a671c5f36183726db2341be58feae1da2deced843240f7b502ba659',
    auxiliary: '0000000000000000000000000000000000000000000000000000000000000001',
    message: '243f6a8885a308d313198a2e03707344a4093822299f31d0082efa98ec4e6c89',
    signature:
      '6896bd60eeae296db48a229ff71dfe071bde413e6d43f917dc8dcf8c78de3341' +
      '8906d11ac976abccb20b091292bff4ea897efcb639ea871cfa95f6de339e4b0a',
  },
  {
    index: 2,
    secret_key: 'c90fdaa22168c234c4c6628b80dc1cd129024e088a67cc74020bbea63b14e5c9',
    public_key: 'dd308afec5777e13121fa72b9cc1b7cc0139715309b086c960e18fd969774eb8',
    auxiliary: 'c87aa53824b4d7ae2eb035a2b5bbbccc080e76cdc6d1692c4b0b62d798e6d906',
    message: '7e2d58d8b3bcdf1abadec7829054f90dda9805aab56c77333024b9d0a508b75c',
    signature:
      '5831aaeed7b44bb74e5eab94ba9d4294c49bcf2a60728d8b4c200f50dd313c1b' +
      'ab745879a5ad954a72c45a91c3a51d3c7adea98d82f8481e0e1e03674a6f3fb7',
  },
  {
    // "test fails if msg is reduced modulo p or n"
    index: 3,
    secret_key: '0b432b2677937381aef05bb02a66ecd012773062cf3fa2549e44f58ed2401710',
    public_key: '25d1dff95105f5253c4022f628a996ad3a0d95fbf21d468a1b33f8c160d8f517',
    auxiliary: 'ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
    message: 'ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
    signature:
      '7eb0509757e246f19449885651611cb965ecc1a187dd51b64fda1edc9637d5ec' +
      '97582b9cb13db3933705b32ba982af5af25fd78881ebb32771fc5922efc66ea3',
  },
  {
    // "message of size 0 (added 2022-12)"
    index: 15,
    secret_key: '0340034003400340034003400340034003400340034003400340034003400340',
    public_key: '778caa53b4393ac467774d09497a87224bf9fab6f6e68b23086497324d6fd117',
    auxiliary: '0000000000000000000000000000000000000000000000000000000000000000',
    message: '',
    signature:
      '71535db165ecd9fbbc046e5ffaea61186bb6ad436732fccc25291a55895464cf' +
      '6069ce26bf03466228f19a3a62db8a649f2d560fac652827d1af0574e427ab63',
  },
  {
    // "message of size 1 (added 2022-12)"
    index: 16,
    secret_key: '0340034003400340034003400340034003400340034003400340034003400340',
    public_key: '778caa53b4393ac467774d09497a87224bf9fab6f6e68b23086497324d6fd117',
    auxiliary: '0000000000000000000000000000000000000000000000000000000000000000',
    message: '11',
    signature:
      '08a20a0afef64124649232e0693c583ab1b9934ae63b4c3511f3ae1134c6a303' +
      'ea3173bfea6683bd101fa5aa5dbc1996fe7cacfc5a577d33ec14564cec2bacbf',
  },
  {
    // "message of size 17 (added 2022-12)"
    index: 17,
    secret_key: '0340034003400340034003400340034003400340034003400340034003400340',
    public_key: '778caa53b4393ac467774d09497a87224bf9fab6f6e68b23086497324d6fd117',
    auxiliary: '0000000000000000000000000000000000000000000000000000000000000000',
    message: '0102030405060708090a0b0c0d0e0f1011',
    signature:
      '5130f39a4059b43bc7cac09a19ece52b5d8699d1a71e3c52da9afdb6b50ac370' +
      'c4a482b77bf960f8681540e25b6771ece1e5a37fd80e5a51897c5566a97ea5a5',
  },
  {
    // "message of size 100 (added 2022-12)"
    index: 18,
    secret_key: '0340034003400340034003400340034003400340034003400340034003400340',
    public_key: '778caa53b4393ac467774d09497a87224bf9fab6f6e68b23086497324d6fd117',
    auxiliary: '0000000000000000000000000000000000000000000000000000000000000000',
    message: '99'.repeat(100),
    signature:
      '403b12b0d8555a344175ea7ec746566303321e5dbfa8be6f091635163eca79a8' +
      '585ed3e3170807e7c03b720fc54c7b23897fcba0e9d0b4a06894cfd249f22367',
  },
]
