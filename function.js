import { drivers, teamPrincipal } from "./data.js";

export function addDriver(nama, team, number, points) {
    const newDriver = {
        id: drivers.length ++,
        nama: nama,
        team: team,
        number: number,
        points: points
    };
    drivers.push(newDriver);
    console.log(`New driver ${newDriver.nama} has set a contract with ${newDriver.team}.`), newDriver;
}

export function addteamPrincipal(nama, team) {
    const newTeamPrincipals = {
        id: teamPrincipal.length ++,
        nama: nama,
        team: team,
    };
    teamPrincipal.push(newTeamPrincipals);
    console.log(`New driver ${newTeamPrincipals.nama} has set a contract with ${newTeamPrincipals.team}.`), newTeamPrincipals;
}

export function showDriverlist() {
    console.log("Drivers List:");
    drivers.forEach(drive => {
        console.log(`Id: ${drive.id}, Nama: ${drive.nama}, team: ${drive.team}, points: ${drive.points}`);
    });
}

export function updateTeamPrincipal(id, newTeamPrincipal) {
    const teamPrincipallist = teamPrincipal.find(tpList => tpList.id === id);
    if (teamPrincipallist) {
        teamPrincipallist.nama = newTeamPrincipal;
        console.log(`${teamPrincipallist.nama} has sign new contract in ${teamPrincipallist.team}`), teamPrincipallist;
    } else {
        console.log("Id team principal tidak ditemukan");
    }
}

export function showTeamPrincipallist() {
    console.log("Team Principal List:");
    teamPrincipal.forEach(tp => {
        console.log(`Id: ${tp.id}, Nama: ${tp.nama}, Team: ${tp.team}`);
    });
}

export function updateRacePoints(id, earnedPoints) {
  const driver = drivers.find((d) => d.id === id);
  if (driver) {
    driver.points += earnedPoints;
    console.log(
      `${driver.nama} mendapatkan ${earnedPoints} poin. Total sekarang: ${driver.points}`
    );
  } else {
    console.log(`Pembalap dengan ID ${id} tidak ditemukan.`);
  }
}

export function sortdriverchampionshipStandings() {
    const listchampsdrivers = ("Driver Championship Standings");
    console.log("Driver Championship Standings: ")
    const sorted = [...drivers].sort((a, b) => b.points - a.points);
    sorted.forEach((drivers, index) => {
        console.log(`${index + 1}. ${drivers.nama} - ${drivers.team} - ${drivers.points} pts`);
    });
}

export function deleteDriver(id) {
  const index = drivers.findIndex((driver) => driver.id === id);
  if (index !== -1) {
    console.log(`Pembalap ${drivers[index].nama} berhasil dihapus.`);
    drivers.splice(index, 1);
  } else {
    console.log(`Pembalap dengan ID ${id} tidak ditemukan.`);
  }
}

export function deleteteamPrincipal(id) {
  const index = teamPrincipal.findIndex((tp) => tp.id === id);
  if (index !== -1) {
    console.log(`Team Principal ${drivers[index].nama} berhasil dihapus.`);
    drivers.splice(index, 1);
  } else {
    console.log(`Team Principal dengan ID ${id} tidak ditemukan.`);
  }
}