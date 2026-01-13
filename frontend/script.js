// Mengambil elemen-elemen dari HTML
const connectBtn = document.getElementById("connectBtn");
const statusEl = document.getElementById("status");
const addressEl = document.getElementById("address");
const networkEl = document.getElementById("network");
const balanceEl = document.getElementById("balance");
const studentNameEl = document.getElementById("student-name");
const studentNimEl = document.getElementById("student-nim");

// Data Mahasiswa (JANGAN LUPA DIISI YA!)
// Ganti dengan nama dan NIM kalian masing-masing
const STUDENT_NAME = "Dimas Febrianto Wicaksono";
const STUDENT_NIM = "251011401392";

// Avalanche Fuji Testnet Chain ID (HEX) - Ini ID khusus untuk testnet Avalanche
const AVALANCHE_FUJI_CHAIN_ID = "0xa869";

// Fungsi helper untuk mengubah format balance dari wei ke AVAX biar kebaca
function formatAvaxBalance(balanceHex) {
  const balance = BigInt(balanceHex);
  return Number(balance) / 1e18;
}

// Fungsi buat motong address biar gak kepanjangan (contoh: 0x123...456)
function shortenAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Fungsi utama untuk connect ke wallet
async function connectWallet() {
  if (typeof window.ethereum === "undefined") {
    alert("Core Wallet / MetaMask tidak terdeteksi!");
    return;
  }
  console.log('window.ethereum', window.ethereum);

  try {
    statusEl.textContent = "Connecting...";
    connectBtn.disabled = true;
    connectBtn.textContent = "Connecting...";

    // Minta izin user buat akses akun Metamask/Core mereka
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    const address = accounts[0];
    addressEl.textContent = shortenAddress(address);
    // Tampilkan Nama & NIM
    studentNameEl.textContent = STUDENT_NAME;
    studentNimEl.textContent = STUDENT_NIM;

    // Cek kita lagi konek ke network apa nih
    const chainId = await window.ethereum.request({
      method: "eth_chainId",
    });

    // Validasi: Harus konek ke Avalanche Fuji ya!
    if (chainId !== AVALANCHE_FUJI_CHAIN_ID) {
      networkEl.textContent = "Wrong Network ❌";
      statusEl.textContent = "Please switch to Avalanche Fuji";
      statusEl.style.color = "red";
      return;
    }

    networkEl.textContent = "Avalanche Fuji Testnet";
    statusEl.textContent = "Connected ✅";
    statusEl.style.color = "#22c55e";

    // Disable connect button
    connectBtn.disabled = true;
    connectBtn.textContent = "Wallet Connected";

    // Ambil saldo wallet user
    const balance = await window.ethereum.request({
      method: "eth_getBalance",
      params: [address, "latest"],
    });

    balanceEl.textContent = formatAvaxBalance(balance).toFixed(4);

  } catch (error) {
    console.error(error);
    statusEl.textContent = "Connection Failed ❌";
    statusEl.style.color = "red";
    connectBtn.disabled = false;
    connectBtn.textContent = "Connect Wallet";
  }
}

// Pasang event listener buat tombol connect
connectBtn.addEventListener("click", connectWallet);

// Auto update kalo user ganti akun atau ganti network di walletnya
if (window.ethereum) {
  window.ethereum.on("accountsChanged", (accounts) => {
    if (accounts.length > 0) {
      connectWallet();
    } else {
      statusEl.textContent = "Not Connected";
      statusEl.style.color = "initial";
      addressEl.textContent = "-";
      networkEl.textContent = "-";
      balanceEl.textContent = "-";
      studentNameEl.textContent = "-";
      studentNimEl.textContent = "-";
      connectBtn.disabled = false;
      connectBtn.textContent = "Connect Wallet";
    }
  });

  window.ethereum.on("chainChanged", () => {
    connectWallet();
  });
}
