/**
 * @author Davis Gomez (zinetnorf)
 * @version 1.0.0
 * Component to integrate Virtual Select in Angular.
 * Official Plugin Documentation: https://github.com/sa-si-dev/virtual-select
 * License: MIT License
 */

import { Component, AfterViewInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'ngx-virtual-select-dvx',
  standalone: true,
  imports: [],
  template: `
    <div [id]="eleName"></div>
  `,
  styles: []
})
export class NgxVirtualSelectComponent implements AfterViewInit, OnChanges {

  // *INSTANCIA
  public ref: any = null;

  // *NAME
  protected eleName = 'ng-vs-' + Math.floor(Math.random() * 1000);

  // *PROPERTIES
  @Input() public dropboxWrapper: string = 'self';
  @Input() public options: any[] = [];
  @Input() public valueKey: string = 'value';
  @Input() public labelKey: string = 'label';
  @Input() public descriptionKey: string = 'description';
  @Input() public aliasKey: string = 'alias';
  @Input() public disabledOptions: any[] = [];
  @Input() public multiple: boolean = false;
  @Input() public search: boolean = false;
  @Input() public searchByStartsWith: boolean = false;
  @Input() public searchGroup: boolean = false;
  @Input() public searchNormalize: boolean = false;
  @Input() public disabled: boolean = false;
  @Input() public required: boolean = false;
  @Input() public autofocus: boolean = false;
  @Input() public hideClearButton: boolean = false;
  @Input() public autoSelectFirstOption: boolean = false;
  @Input() public hasOptionDescription: boolean = false;
  @Input() public disableSelectAll: boolean = false;
  @Input() public optionsCount: number = 5;
  @Input() public optionHeight: string = '40px';
  @Input() public position: string = 'bottom left';
  @Input() public textDirection: string = 'ltr';
  @Input() public selectedValue: string | any[] = '';
  @Input() public silentInitialValueSet: boolean = false;
  @Input() public dropboxWidth: string = '';
  @Input() public zIndex: number = 1;
  @Input() public noOfDisplayValues: number = 50;
  @Input() public allowNewOption: boolean = false;
  @Input() public tooltipFontSize: string = '14px';
  @Input() public tooltipAlignment: string = 'center';
  @Input() public tooltipMaxWidth: string = '300px';
  @Input() public showSelectedOptionsFirst: boolean = false;
  @Input() public focusSelectedOptionOnOpen: boolean = true;
  @Input() public markSearchResults: boolean = false;
  @Input() public name: string = '';
  @Input() public keepAlwaysOpen: boolean = false;
  @Input() public maxValues: number = 0;
  @Input() public minValues: number = 0;
  @Input() public additionalClasses: string = '';
  @Input() public additionalDropboxClasses: string = '';
  @Input() public additionalDropboxContainerClasses: string = '';
  @Input() public additionalToggleButtonClasses: string = '';
  @Input() public showDropboxAsPopup: boolean = true;
  @Input() public popupDropboxBreakpoint: string = '576px';
  @Input() public popupPosition: string = 'center';
  @Input() public onServerSearch?: Function;
  @Input() public searchDelay: number = 300;
  @Input() public labelRenderer?: Function;
  @Input() public selectedLabelRenderer?: Function;
  @Input() public hideValueTooltipOnSelectAll: boolean = true;
  @Input() public showOptionsOnlyOnSearch: boolean = false;
  @Input() public selectAllOnlyVisible: boolean = false;
  @Input() public alwaysShowSelectedOptionsCount: boolean = false;
  @Input() public alwaysShowSelectedOptionsLabel: boolean = false;
  @Input() public disableAllOptionsSelectedText: boolean = false;
  @Input() public showValueAsTags: boolean = false;
  @Input() public disableOptionGroupCheckbox: boolean = false;
  @Input() public enableSecureText: boolean = false;
  @Input() public setValueAsArray: boolean = false;
  @Input() public emptyValue: string = '';
  @Input() public disableValidation: boolean = false;
  @Input() public useGroupValue: boolean = false;
  @Input() public maxWidth: string = '250px';
  @Input() public updatePositionThrottle: number = 100;
  @Input() public showDuration: number = 300;
  @Input() public hideDuration: number = 200;

  // *TEXT PROPERTIES
  @Input() public ariaLabelledby: string = '';
  @Input() public ariaLabelText: string = 'Options list';
  @Input() public ariaLabelTagClearButtonText: string = 'Clear option';
  @Input() public ariaLabelSearchClearButtonText: string = 'Clear search input';
  @Input() public ariaLabelClearButtonText: string = 'Clear button';
  @Input() public ariaLabelSelectAllButtonText: string = 'Select all';
  @Input() public placeholder: string = 'Select';
  @Input() public noOptionsText: string = 'No options found';
  @Input() public noSearchResultsText: string = 'No results found';
  @Input() public selectAllText: string = 'Select all';
  @Input() public searchFormLabel: string = 'Search';
  @Input() public searchPlaceholderText: string = 'Search...';
  @Input() public optionsSelectedText: string = 'options selected';
  @Input() public optionSelectedText: string = 'option selected';
  @Input() public allOptionsSelectedText: string = 'All';
  @Input() public clearButtonText: string = 'Clear';
  @Input() public moreText: string = 'more...';


  // *EVENTS
  @Output() public onChange: EventEmitter<any> = new EventEmitter<any>();
  @Output() public onBeforeOpen: EventEmitter<any> = new EventEmitter<any>();
  @Output() public onAfterOpen: EventEmitter<any> = new EventEmitter<any>();
  @Output() public onBeforeClose: EventEmitter<any> = new EventEmitter<any>();
  @Output() public onAfterClose: EventEmitter<any> = new EventEmitter<any>();
  @Output() public onReset: EventEmitter<any> = new EventEmitter<any>();

  // *CUSTOM EVENTS
  @Output() public onBeforeRender: EventEmitter<any> = new EventEmitter<any>();
  @Output() public onRender: EventEmitter<any> = new EventEmitter<any>();


  ngAfterViewInit() {

    this.onBeforeRender.emit();

    const vs = (window as any).VirtualSelect;
    if (!vs || !vs.init) {
      console.error('VirtualSelect is not available. Ensure virtual-select.min.js is included in scripts.');
      return;
    }

    vs.init({
      ele: `#${this.eleName}`,
      
      dropboxWrapper: this.dropboxWrapper,
      options: this.options,
      valueKey: this.valueKey,
      labelKey: this.labelKey,
      descriptionKey: this.descriptionKey,
      aliasKey: this.aliasKey,
      disabledOptions: this.disabledOptions,
      multiple: this.multiple,
      search: this.search,
      searchByStartsWith: this.searchByStartsWith,
      searchGroup: this.searchGroup,
      searchNormalize: this.searchNormalize,
      disabled: this.disabled,
      required: this.required,
      autofocus: this.autofocus,
      hideClearButton: this.hideClearButton,
      autoSelectFirstOption: this.autoSelectFirstOption,
      hasOptionDescription: this.hasOptionDescription,
      disableSelectAll: this.disableSelectAll,
      optionsCount: this.optionsCount,
      optionHeight: this.optionHeight,
      position: this.position,
      textDirection: this.textDirection,
      selectedValue: this.selectedValue,
      silentInitialValueSet: this.silentInitialValueSet,
      dropboxWidth: this.dropboxWidth,
      zIndex: this.zIndex,
      noOfDisplayValues: this.noOfDisplayValues,
      allowNewOption: this.allowNewOption,
      tooltipFontSize: this.tooltipFontSize,
      tooltipAlignment: this.tooltipAlignment,
      tooltipMaxWidth: this.tooltipMaxWidth,
      showSelectedOptionsFirst: this.showSelectedOptionsFirst,
      focusSelectedOptionOnOpen: this.focusSelectedOptionOnOpen,
      markSearchResults: this.markSearchResults,
      name: this.name,
      keepAlwaysOpen: this.keepAlwaysOpen,
      maxValues: this.maxValues,
      minValues: this.minValues,
      additionalClasses: this.additionalClasses,
      additionalDropboxClasses: this.additionalDropboxClasses,
      additionalDropboxContainerClasses: this.additionalDropboxContainerClasses,
      additionalToggleButtonClasses: this.additionalToggleButtonClasses,
      showDropboxAsPopup: this.showDropboxAsPopup,
      popupDropboxBreakpoint: this.popupDropboxBreakpoint,
      popupPosition: this.popupPosition,
      onServerSearch: this.onServerSearch,
      searchDelay: this.searchDelay,
      labelRenderer: this.labelRenderer,
      selectedLabelRenderer: this.selectedLabelRenderer,
      hideValueTooltipOnSelectAll: this.hideValueTooltipOnSelectAll,
      showOptionsOnlyOnSearch: this.showOptionsOnlyOnSearch,
      selectAllOnlyVisible: this.selectAllOnlyVisible,
      alwaysShowSelectedOptionsCount: this.alwaysShowSelectedOptionsCount,
      alwaysShowSelectedOptionsLabel: this.alwaysShowSelectedOptionsLabel,
      disableAllOptionsSelectedText: this.disableAllOptionsSelectedText,
      showValueAsTags: this.showValueAsTags,
      disableOptionGroupCheckbox: this.disableOptionGroupCheckbox,
      enableSecureText: this.enableSecureText,
      setValueAsArray: this.setValueAsArray,
      emptyValue: this.emptyValue,
      disableValidation: this.disableValidation,
      useGroupValue: this.useGroupValue,
      maxWidth: this.maxWidth,
      updatePositionThrottle: this.updatePositionThrottle,
      showDuration: this.showDuration,
      hideDuration: this.hideDuration,

      ariaLabelledby: this.ariaLabelledby,
      ariaLabelText: this.ariaLabelText,
      ariaLabelTagClearButtonText: this.ariaLabelTagClearButtonText,
      ariaLabelSearchClearButtonText: this.ariaLabelSearchClearButtonText,
      ariaLabelClearButtonText: this.ariaLabelClearButtonText,
      ariaLabelSelectAllButtonText: this.ariaLabelSelectAllButtonText,
      placeholder: this.placeholder,
      noOptionsText: this.noOptionsText,
      noSearchResultsText: this.noSearchResultsText,
      selectAllText: this.selectAllText,
      searchFormLabel: this.searchFormLabel,
      searchPlaceholderText: this.searchPlaceholderText,
      optionsSelectedText: this.optionsSelectedText,
      optionSelectedText: this.optionSelectedText,
      allOptionsSelectedText: this.allOptionsSelectedText,
      clearButtonText: this.clearButtonText,
      moreText: this.moreText
    });

    this.ref = document.querySelector(`#${this.eleName}`) as any;
    if (!this.ref) {
      console.error(`Element with ID ${this.eleName} not found.`);
      return;
    }
    this.ref.addEventListener('change', (event: any) => this.onChange.emit(event.target.value));
    this.ref.addEventListener('beforeOpen', (event: any) => this.onBeforeOpen.emit(event));
    this.ref.addEventListener('afterOpen', (event: any) => this.onAfterOpen.emit(event));
    this.ref.addEventListener('beforeClose', (event: any) => this.onBeforeClose.emit(event));
    this.ref.addEventListener('afterClose', (event: any) => this.onAfterClose.emit(event));
    this.ref.addEventListener('reset', (event: any) => this.onReset.emit(event));

    this.onRender.emit();

  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.ref && changes['options']) {
      this.ref.setOptions(changes['options'].currentValue);
    }
  }

}