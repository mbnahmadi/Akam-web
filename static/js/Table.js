document.addEventListener('DOMContentLoaded', function() {
  addPagerToTables('#someTable', 7);
});

function addPagerToTables(tables, rowsPerPage = 10) {
  tables = typeof tables == "string" ? document.querySelectorAll(tables) : tables;

  for (let table of tables) {
      addPagerToTable(table, rowsPerPage);
  }
}

function addPagerToTable(table, rowsPerPage = 10) {
  let tBodyRows = getBodyRows(table);
  let numPages = Math.ceil(tBodyRows.length / rowsPerPage);

  if (numPages === 1) return;

  let navContainer = document.querySelector('#navContainer');
  for (let i = 0; i < numPages; i++) {
      let pageNum = i + 1;

      let a = document.createElement('a');
      a.href = '#';
      a.rel = i;
      a.textContent = pageNum;
      a.addEventListener('click', function(e) {
          e.preventDefault();  // جلوگیری از حرکت به بالای صفحه
          changeToPage(table, pageNum, rowsPerPage);
      });

      navContainer.appendChild(a);
  }

  changeToPage(table, 1, rowsPerPage);
}

function changeToPage(table, page, rowsPerPage) {
  let startItem = (page - 1) * rowsPerPage;
  let endItem = startItem + rowsPerPage;
  let navAs = document.querySelectorAll('#navContainer a');
  let tBodyRows = getBodyRows(table);

  for (let i = 0; i < navAs.length; i++) {
      if (i === page - 1) {
          navAs[i].classList.add('active');
      } else {
          navAs[i].classList.remove('active');
      }
  }

  for (let i = 0; i < tBodyRows.length; i++) {
      // اضافه کردن انیمیشن خروج
      if (tBodyRows[i].style.display === '' && (i < startItem || i >= endItem)) {
          tBodyRows[i].classList.add('fade-out');
          tBodyRows[i].addEventListener('animationend', function() {
              tBodyRows[i].style.display = 'none';
              tBodyRows[i].classList.remove('fade-out');
          }, { once: true });
      }

      // اضافه کردن انیمیشن ورود
      if (i >= startItem && i < endItem) {
          tBodyRows[i].style.display = 'none'; // پنهان کردن برای انیمیشن ورود
          setTimeout(() => {
              tBodyRows[i].style.display = ''; 
              tBodyRows[i].classList.add('fade-in');
              tBodyRows[i].addEventListener('animationend', function() {
                  tBodyRows[i].classList.remove('fade-in');
              }, { once: true });
          }, 500); // زمان همزمان با انیمیشن خروج
      }
  }
}

function getBodyRows(table) {
  let initial = table.querySelectorAll('tbody tr');
  return Array.from(initial).filter(row => row.querySelectorAll('td').length > 0);
}

