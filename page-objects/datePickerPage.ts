import {Page,expect} from '@playwright/test'
import { HelperBase } from './helperBase';

export class DatepickerPage extends HelperBase{

    constructor(page: Page){
        super(page);
    }

    async selectCommonDatePickerDateFromToday(numberOfDaysFromToday: number){
        const calendarInputField = this.page.getByPlaceholder("Form Picker");
        await calendarInputField.click();
        const dateToAssert = await this.selectDateInTheCalendar(numberOfDaysFromToday);
        await expect(calendarInputField).toHaveValue(dateToAssert);
    }

    async selectDatepickerWithRangeFromToday(startDayFromToday: number, endDayFromToday: number){
        const calendarInputField = this.page.getByPlaceholder("Range Picker");
        await calendarInputField.click();
        const dateToAssertStart = await this.selectDateInTheCalendar(startDayFromToday);
        const dateToAssertEnd = await this.selectDateInTheCalendar(endDayFromToday);
        const dateToAssert = `${dateToAssertStart} - ${dateToAssertEnd}`
        await expect(calendarInputField).toHaveValue(dateToAssert);
    }


    private async selectDateInTheCalendar(numberOfDaysFromToday: number) {
        const date = new Date();
        date.setDate(date.getDate() + numberOfDaysFromToday);

        const expectedDate = date.getDate().toString();
        const expectedMonthShort = date.toLocaleString('en-US', { month: 'short' });
        const expectedMonthLong = date.toLocaleString('en-US', { month: 'long' });
        const expectedYear = date.getFullYear();

        const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`;
        const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`;

        const calendar = this.page.locator('nb-datepicker-container').last();

        await calendar.waitFor({ state: 'visible' });

        let calendarMonthAndYear = await calendar
            .locator('nb-calendar-view-mode')
            .textContent();

        while (!calendarMonthAndYear?.includes(expectedMonthAndYear)) {
            await calendar
                .locator('nb-calendar-pageable-navigation [data-name="chevron-right"]')
                .click();

            calendarMonthAndYear = await calendar
                .locator('nb-calendar-view-mode')
                .textContent();
        }

    await calendar
        .locator('.day-cell:not(.bounding-month)')
        .filter({ hasText: new RegExp(`^\\s*${expectedDate}\\s*$`) })
        .click();

    return dateToAssert;
}
}