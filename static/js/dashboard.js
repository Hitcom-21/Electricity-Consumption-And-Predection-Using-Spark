// ==================================================
    // OVERVIEW
    // ==================================================

    async function loadOverview() {

        try {

            const response =
                await fetch(
                    "/api/overview"
                );

            const data =
                await response.json();


            document.getElementById(
                "averageConsumption"
            ).innerText =
                data.average_consumption.toFixed(3)
                + " kW";


            document.getElementById(
                "peakHour"
            ).innerText =
                data.peak_hour;


            document.getElementById(
                "maximumPower"
            ).innerText =
                data.maximum_power.toFixed(3)
                + " kW";


            const datePicker =
                document.getElementById(
                    "datePicker"
                );


            datePicker.min =
                data.min_date;


            datePicker.max =
                data.max_date;


            datePicker.value =
                data.min_date;


            const yearPicker =
                document.getElementById(
                    "yearPicker"
                );


            yearPicker.innerHTML = "";


            data.available_years.forEach(
                function(year) {

                    const option =
                        document.createElement(
                            "option"
                        );

                    option.value =
                        year;

                    option.textContent =
                        year;

                    yearPicker.appendChild(
                        option
                    );

                }
            );


            const dailyYearPicker =
                document.getElementById(
                    "dailyYearPicker"
                );


            dailyYearPicker.innerHTML = "";


            data.available_years.forEach(
                function(year) {

                    const option =
                        document.createElement(
                            "option"
                        );

                    option.value =
                        year;

                    option.textContent =
                        year;

                    dailyYearPicker.appendChild(
                        option
                    );

                }
            );

        }

        catch (error) {

            console.error(
                "Overview error:",
                error
            );

        }

    }


    // ==================================================
    // CREATE Y AXIS
    // ==================================================

    function createYAxis(
        elementId,
        maximum
    ) {

        const axis =
            document.getElementById(
                elementId
            );


        axis.innerHTML = "";


        for (
            let i = 5;
            i >= 0;
            i--
        ) {

            const value =
                (maximum / 5) * i;


            const label =
                document.createElement(
                    "div"
                );


            label.innerText =
                value.toFixed(1)
                + " kW";


            axis.appendChild(
                label
            );

        }

    }


    // ==================================================
    // HOURLY
    // ==================================================

    async function loadHourlyData() {

        const date =
            document.getElementById(
                "datePicker"
            ).value;


        if (!date) {

            alert(
                "Please select a date."
            );

            return;

        }


        const graph =
            document.getElementById(
                "hourlyGraph"
            );


        const xAxis =
            document.getElementById(
                "hourlyXAxis"
            );


        graph.innerHTML = "";

        xAxis.innerHTML = "";


        try {

            const response =
                await fetch(
                    "/api/hourly?date="
                    + date
                );


            const data =
                await response.json();


            if (
                !data.hours ||
                data.hours.length === 0
            ) {

                document.getElementById(
                    "hourlyMessage"
                ).innerText =
                    "No data available for this date.";

                return;

            }


            document.getElementById(
                "hourlyMessage"
            ).innerText = "";


            const maximum =
                Math.ceil(
                    Math.max(
                        ...data.values
                    ) * 2
                ) / 2;


            createYAxis(
                "hourlyYAxis",
                maximum
            );


            data.values.forEach(
                function(value, index) {

                    const container =
                        document.createElement(
                            "div"
                        );


                    container.className =
                        "bar-container";


                    const bar =
                        document.createElement(
                            "div"
                        );


                    bar.className =
                        "bar";


                    const height =
                        (
                            value /
                            maximum
                        ) * 100;


                    bar.style.height =
                        height + "%";


                    const valueLabel =
                        document.createElement(
                            "div"
                        );


                    valueLabel.className =
                        "bar-value";


                    valueLabel.innerText =
                        value.toFixed(3)
                        + " kW";


                    bar.appendChild(
                        valueLabel
                    );


                    container.appendChild(
                        bar
                    );


                    graph.appendChild(
                        container
                    );


                    const xLabel =
                        document.createElement(
                            "div"
                        );


                    xLabel.className =
                        "x-label";


                    const hour =
                        String(
                            data.hours[index]
                        ).padStart(
                            2,
                            "0"
                        );


                    xLabel.innerText =
                        hour + ":00";


                    xAxis.appendChild(
                        xLabel
                    );

                }
            );

        }

        catch (error) {

            console.error(
                "Hourly error:",
                error
            );

        }

    }


    // ==================================================
    // MONTHLY
    // ==================================================

    async function loadMonthlyData() {

        const year =
            document.getElementById(
                "yearPicker"
            ).value;


        if (!year) {

            alert(
                "Please select a year."
            );

            return;

        }


        const graph =
            document.getElementById(
                "monthlyGraph"
            );


        const xAxis =
            document.getElementById(
                "monthlyXAxis"
            );


        graph.innerHTML = "";

        xAxis.innerHTML = "";


        try {

            const response =
                await fetch(
                    "/api/monthly?year="
                    + year
                );


            const data =
                await response.json();


            if (
                !data.months ||
                data.months.length === 0
            ) {

                document.getElementById(
                    "monthlyMessage"
                ).innerText =
                    "No data available for this year.";

                return;

            }


            document.getElementById(
                "monthlyMessage"
            ).innerText = "";


            const maximum =
                Math.ceil(
                    Math.max(
                        ...data.values
                    ) * 2
                ) / 2;


            createYAxis(
                "monthlyYAxis",
                maximum
            );


            data.values.forEach(
                function(value, index) {

                    const container =
                        document.createElement(
                            "div"
                        );


                    container.className =
                        "bar-container";


                    const bar =
                        document.createElement(
                            "div"
                        );


                    bar.className =
                        "bar";


                    const height =
                        (
                            value /
                            maximum
                        ) * 100;


                    bar.style.height =
                        height + "%";


                    const valueLabel =
                        document.createElement(
                            "div"
                        );


                    valueLabel.className =
                        "bar-value";


                    valueLabel.innerText =
                        value.toFixed(3)
                        + " kW";


                    bar.appendChild(
                        valueLabel
                    );


                    container.appendChild(
                        bar
                    );


                    graph.appendChild(
                        container
                    );


                    const xLabel =
                        document.createElement(
                            "div"
                        );


                    xLabel.className =
                        "x-label";


                    xLabel.innerText =
                        data.labels[index];


                    xAxis.appendChild(
                        xLabel
                    );

                }
            );

        }

        catch (error) {

            console.error(
                "Monthly error:",
                error
            );

        }

    }


    // ==================================================
    // DAILY
    // ==================================================

    async function loadDailyData() {

        const year =
            document.getElementById(
                "dailyYearPicker"
            ).value;


        const month =
            document.getElementById(
                "dailyMonthPicker"
            ).value;


        if (!year || !month) {

            alert(
                "Please select year and month."
            );

            return;

        }


        const graph =
            document.getElementById(
                "dailyGraph"
            );


        const xAxis =
            document.getElementById(
                "dailyXAxis"
            );

        graph.onscroll = function() {
            xAxis.scrollLeft = graph.scrollLeft;
        };

        xAxis.onscroll = function() {
            graph.scrollLeft = xAxis.scrollLeft;
        };


        graph.innerHTML = "";

        xAxis.innerHTML = "";


        try {

            const response =
                await fetch(
                    "/api/daily?year="
                    + year
                    + "&month="
                    + month
                );


            const data =
                await response.json();


            if (
                !data.days ||
                data.days.length === 0
            ) {

                document.getElementById(
                    "dailyMessage"
                ).innerText =
                    "No data available for this month.";

                return;

            }


            document.getElementById(
                "dailyMessage"
            ).innerText = "";


            const maximum =
                Math.ceil(
                    Math.max(
                        ...data.values
                    ) * 2
                ) / 2;


            createYAxis(
                "dailyYAxis",
                maximum
            );


            data.values.forEach(
                function(value, index) {

                    const container =
                        document.createElement(
                            "div"
                        );


                    container.className =
                        "bar-container";


                    const bar =
                        document.createElement(
                            "div"
                        );


                    bar.className =
                        "bar";


                    const height =
                        (
                            value /
                            maximum
                        ) * 100;


                    bar.style.height =
                        height + "%";


                    const valueLabel =
                        document.createElement(
                            "div"
                        );


                    valueLabel.className =
                        "bar-value";


                    valueLabel.innerText =
                        value.toFixed(3)
                        + " kW";


                    bar.appendChild(
                        valueLabel
                    );


                    container.appendChild(
                        bar
                    );


                    graph.appendChild(
                        container
                    );


                    const xLabel =
                        document.createElement(
                            "div"
                        );


                    xLabel.className =
                        "x-label";


                    xLabel.innerText =
                        data.days[index];


                    xAxis.appendChild(
                        xLabel
                    );

                }
            );

        }

        catch (error) {

            console.error(
                "Daily error:",
                error
            );

        }

    }


    // ==================================================
    // YEARLY
    // ==================================================

    async function loadYearlyData() {

        const graph =
            document.getElementById(
                "yearlyGraph"
            );


        const xAxis =
            document.getElementById(
                "yearlyXAxis"
            );


        graph.innerHTML = "";

        xAxis.innerHTML = "";


        try {

            const response =
                await fetch(
                    "/api/yearly"
                );


            const data =
                await response.json();


            if (
                !data.years ||
                data.years.length === 0
            ) {

                document.getElementById(
                    "yearlyMessage"
                ).innerText =
                    "No yearly data available.";

                return;

            }


            document.getElementById(
                "yearlyMessage"
            ).innerText = "";


            const maximum =
                Math.ceil(
                    Math.max(
                        ...data.values
                    ) * 2
                ) / 2;


            createYAxis(
                "yearlyYAxis",
                maximum
            );


            data.values.forEach(
                function(value, index) {

                    const container =
                        document.createElement(
                            "div"
                        );


                    container.className =
                        "bar-container";


                    const bar =
                        document.createElement(
                            "div"
                        );


                    bar.className =
                        "bar";


                    const height =
                        (
                            value /
                            maximum
                        ) * 100;


                    bar.style.height =
                        height + "%";


                    const valueLabel =
                        document.createElement(
                            "div"
                        );


                    valueLabel.className =
                        "bar-value";


                    valueLabel.innerText =
                        value.toFixed(3)
                        + " kW";


                    bar.appendChild(
                        valueLabel
                    );


                    container.appendChild(
                        bar
                    );


                    graph.appendChild(
                        container
                    );


                    const xLabel =
                        document.createElement(
                            "div"
                        );


                    xLabel.className =
                        "x-label";


                    xLabel.innerText =
                        data.years[index];


                    xAxis.appendChild(
                        xLabel
                    );

                }
            );

        }

        catch (error) {

            console.error(
                "Yearly error:",
                error
            );

        }

    }


    // ==========================================================
    // ENERGY DEMAND PREDICTION
    // ==========================================================

    let predictionData = [];

    let predictionMetrics = [];


    async function loadPredictionData() {

        try {

            const response =
                await fetch(
                    "/api/prediction"
                );


            const data =
                await response.json();


            predictionData =
                data.predictions;


            predictionMetrics =
                data.metrics;


            loadPredictionYears();

            displayModelMetrics();

            updatePredictionChart();

        }

        catch (error) {

            console.error(
                "Prediction error:",
                error
            );

        }

    }


    // ==========================================================
    // LOAD PREDICTION YEARS
    // ==========================================================

    function loadPredictionYears() {

        const yearSelect =
            document.getElementById(
                "predictionYear"
            );


        yearSelect.innerHTML = "";


        const years = [
            ...new Set(
                predictionData.map(
                    row =>
                        row.Day.substring(
                            0,
                            4
                        )
                )
            )
        ];


        years.forEach(
            function(year) {

                const option =
                    document.createElement(
                        "option"
                    );


                option.value =
                    year;


                option.textContent =
                    year;


                yearSelect.appendChild(
                    option
                );

            }
        );

    }


    // ==========================================================
    // UPDATE PREDICTION CHART
    // ==========================================================

    function updatePredictionChart() {

        const selectedYear =
            document.getElementById(
                "predictionYear"
            ).value;


        const selectedMonth =
            parseInt(
                document.getElementById(
                    "predictionMonth"
                ).value
            );


        const filteredData =
            predictionData.filter(
                function(row) {

                    const date =
                        new Date(
                            row.Day +
                            "T00:00:00"
                        );


                    return (
                        date.getFullYear()
                            .toString()
                        === selectedYear
                        &&
                        date.getMonth() + 1
                        === selectedMonth
                    );

                }
            );


        drawPredictionChart(
            filteredData
        );


        if (
            filteredData.length > 0
        ) {

            displaySelectedDay(
                filteredData[0]
            );

        }
        else {

            document.getElementById(
                "selectedDayDetails"
            ).innerText =
                "No prediction data available for this month.";

        }

    }


    // ==========================================================
    // DRAW PREDICTION CHART
    // ==========================================================

    function drawPredictionChart(
        data
    ) {

        const chart =
            document.getElementById(
                "predictionChart"
            );


        chart.innerHTML = "";


        if (
            data.length === 0
        ) {

            chart.innerHTML =
                "<div class='message'>" +
                "No prediction data available for this month." +
                "</div>";

            return;

        }


        const width =
            Math.max(
                700,
                data.length * 35
            );


        const height =
            330;


        const paddingLeft =
            55;


        const paddingRight =
            20;


        const paddingTop =
            20;


        const paddingBottom =
            45;


        const chartWidth =
            width -
            paddingLeft -
            paddingRight;


        const chartHeight =
            height -
            paddingTop -
            paddingBottom;


        const allValues = [];


        data.forEach(
            function(row) {

                allValues.push(
                    row.Actual,
                    row.Linear_Regression,
                    row.Random_Forest,
                    row.GBT
                );

            }
        );


        const maxValue =
            Math.max(
                ...allValues
            );


        const minValue =
            Math.min(
                ...allValues
            );


        const range =
            maxValue -
            minValue || 1;


        function getX(index) {

            if (
                data.length === 1
            ) {

                return (
                    paddingLeft +
                    chartWidth / 2
                );

            }


            return (
                paddingLeft +
                (
                    index /
                    (data.length - 1)
                ) *
                chartWidth
            );

        }


        function getY(value) {

            return (
                paddingTop +
                chartHeight -
                (
                    (
                        value -
                        minValue
                    ) /
                    range
                ) *
                chartHeight
            );

        }


        function createLine(
            column
        ) {

            return data.map(
                function(row, index) {

                    return (
                        getX(index)
                        + ","
                        + getY(
                            row[column]
                        )
                    );

                }
            ).join(" ");

        }


        let svg = `

            <svg
                class="prediction-svg"
                viewBox="0 0 ${width} ${height}"
                preserveAspectRatio="none">

                <line
                    x1="${paddingLeft}"
                    y1="${paddingTop}"
                    x2="${paddingLeft}"
                    y2="${height - paddingBottom}"
                    stroke="#94a3b8"
                    stroke-width="2" />

                <line
                    x1="${paddingLeft}"
                    y1="${height - paddingBottom}"
                    x2="${width - paddingRight}"
                    y2="${height - paddingBottom}"
                    stroke="#94a3b8"
                    stroke-width="2" />

        `;


        // Y-axis

        for (
            let i = 0;
            i <= 5;
            i++
        ) {

            const value =
                minValue +
                (
                    range / 5
                ) * i;


            const y =
                getY(value);


            svg += `

                <line
                    x1="${paddingLeft}"
                    y1="${y}"
                    x2="${width - paddingRight}"
                    y2="${y}"
                    stroke="#e2e8f0"
                    stroke-width="1" />

                <text
                    x="5"
                    y="${y + 4}"
                    font-size="11">
                    ${value.toFixed(2)} kW
                </text>

            `;

        }


        // X-axis

        data.forEach(
            function(row, index) {

                const x =
                    getX(index);


                if (
                    index % 2 === 0 ||
                    data.length <= 15
                ) {

                    const day =
                        row.Day.substring(
                            8,
                            10
                        );


                    svg += `

                        <text
                            x="${x}"
                            y="${height - 12}"
                            text-anchor="middle"
                            font-size="10">
                            ${day}
                        </text>

                    `;

                }

            }
        );


        // Prediction lines

        svg += `

            <polyline
                points="${createLine("Actual")}"
                fill="none"
                stroke="#2563eb"
                stroke-width="3.5" />

            <polyline
                points="${createLine("Linear_Regression")}"
                fill="none"
                stroke="#e68a00"
                stroke-width="2.5" />

            <polyline
                points="${createLine("Random_Forest")}"
                fill="none"
                stroke="#0f9d74"
                stroke-width="2.5" />

            <polyline
                points="${createLine("GBT")}"
                fill="none"
                stroke="#8b5cf6"
                stroke-width="2.5" />

            </svg>

        `;


        chart.innerHTML =
            svg;

    }


    // ==========================================================
    // SELECTED DAY DETAILS
    // ==========================================================

    function displaySelectedDay(
        row
    ) {

        const container =
            document.getElementById(
                "selectedDayDetails"
            );


        container.innerHTML = `

            <strong>
                Selected Date: ${row.Day}
            </strong>


            <div class="prediction-detail-grid">

                <div class="prediction-detail">

                    <h4>
                        Actual Demand
                    </h4>

                    <div class="prediction-detail-value">
                        ${row.Actual.toFixed(3)} kW
                    </div>

                </div>


                <div class="prediction-detail">

                    <h4>
                        Linear Regression
                    </h4>

                    <div class="prediction-detail-value">
                        ${row.Linear_Regression.toFixed(3)} kW
                    </div>

                </div>


                <div class="prediction-detail">

                    <h4>
                        Random Forest
                    </h4>

                    <div class="prediction-detail-value">
                        ${row.Random_Forest.toFixed(3)} kW
                    </div>

                </div>


                <div class="prediction-detail">

                    <h4>
                        GBT Regression
                    </h4>

                    <div class="prediction-detail-value">
                        ${row.GBT.toFixed(3)} kW
                    </div>

                </div>

            </div>

        `;

    }


    // ==========================================================
    // MODEL COMPARISON
    // ==========================================================

    function displayModelMetrics() {

        const tableBody =
            document.getElementById(
                "modelComparisonBody"
            );


        tableBody.innerHTML = "";


        predictionMetrics.forEach(
            function(model) {

                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${model.Model}
                    </td>

                    <td>
                        ${model.MAE.toFixed(3)} kW
                    </td>

                    <td>
                        ${model.RMSE.toFixed(3)} kW
                    </td>

                    <td>
                        ${model.R2.toFixed(3)}
                    </td>

                `;


                tableBody.appendChild(
                    row
                );

            }
        );


        displayBestModel();

    }


    // ==========================================================
    // BEST MODEL
    // ==========================================================

    function displayBestModel() {

        if (
            predictionMetrics.length === 0
        ) {

            return;

        }


        const bestModel =
            predictionMetrics.reduce(
                function(
                    best,
                    current
                ) {

                    if (
                        current.MAE <
                        best.MAE
                    ) {

                        return current;

                    }


                    return best;

                }
            );


        document.getElementById(
            "bestModelName"
        ).innerText =
            bestModel.Model;


        document.getElementById(
            "bestModelMetrics"
        ).innerHTML = `

            <div class="best-model-metrics">

                <div>
                    <strong>MAE:</strong>
                    ${bestModel.MAE.toFixed(3)} kW
                </div>

                <div>
                    <strong>RMSE:</strong>
                    ${bestModel.RMSE.toFixed(3)} kW
                </div>

                <div>
                    <strong>R²:</strong>
                    ${bestModel.R2.toFixed(3)}
                </div>

            </div>

        `;

    }


    // ==========================================================
    // START DASHBOARD
    // ==========================================================

    async function startDashboard() {

        await loadOverview();

        await loadHourlyData();

        await loadMonthlyData();

        await loadDailyData();

        await loadYearlyData();

    }


    // ==========================================================
    // PREDICTION CONTROLS
    // ==========================================================

    document.getElementById(
        "predictionYear"
    ).addEventListener(
        "change",
        updatePredictionChart
    );


    document.getElementById(
        "predictionMonth"
    ).addEventListener(
        "change",
        updatePredictionChart
    );


    startDashboard();

    loadPredictionData();