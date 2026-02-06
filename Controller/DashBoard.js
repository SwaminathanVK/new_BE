
export const getDashboardStats = async (req, res) => {
    try {
      res.json({
        policy: 52,
        corporates: 34,
        employees: 62951,
        lives: 182172,
        insurer: 10,
        payer: 9,
      });
    } catch (error) {
      res.status(500).json({ message: "Server Error" });
    }
  };
  
  export const getDashboardTable = async (req, res) => {
    try {
      const data = [
        {
          sl: 1,
          date: "2025-10-27",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
        {
          sl: 2,
          date: "2025-10-26",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
        {
          sl: 3,
          date: "2025-10-25",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
        {
          sl: 4,
          date: "2025-10-24",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
        {
          sl: 5,
          date: "2025-10-23",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
        {
          sl: 6,
          date: "2025-10-22",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
        {
          sl: 7,
          date: "2025-10-21",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
      ];
  
      res.json({
        columns: Object.keys(data[0]),
        rows: data,
      });
    } catch (error) {
      res.status(500).json({ message: "Server Error" });
    }
  };
  
  export const exportDashboardExcel = async (req, res) => {
    try {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Dashboard");
  
      const data = [
        {
          sl: 1,
          date: "2025-10-27",
          policies: 52,
          corporates: 34,
          activeMembers: 61751,
          inactiveMembers: 1200,
          totalMembers: 62951,
          totalLives: 182172,
        },
      ];
  
      worksheet.columns = Object.keys(data[0]).map((key) => ({
        header: key.toUpperCase(),
        key,
      }));
  
      data.forEach((row) => {
        worksheet.addRow(row);
      });
  
      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader("Content-Disposition", "attachment; filename=dashboard.xlsx");
  
      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      res.status(500).json({ message: "Excel Export Failed" });
    }
  };