import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSpecificationDiscrepancy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noteText: {
      displayName: 'NoteText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * The drafting robot raises a specification discrepancy note against a drawing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noteText: ActionParam.PrimitiveType<'string'>;

    readonly raisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolved: ActionParam.PrimitiveType<'boolean'>;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The drafting robot raises a specification discrepancy note against a drawing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSpecificationDiscrepancy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSpecificationDiscrepancy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The drafting robot raises a specification discrepancy note against a drawing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} noteText
 * @param {ActionParam.PrimitiveType<"timestamp">} [raisedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} resolved
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSpecificationDiscrepancy extends ActionDefinition<flagSpecificationDiscrepancy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSpecificationDiscrepancy';
    description: 'The drafting robot raises a specification discrepancy note against a drawing.';
    displayName: 'Flag Specification Discrepancy';
    modifiedEntities: {
      SpecificationNote: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSpecificationDiscrepancy.ParamsDefinition;
    rid: 'ri.action.flag-specification-discrepancy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-specification-discrepancy';

    signatures: flagSpecificationDiscrepancy.Signatures;
  };
  apiName: 'flagSpecificationDiscrepancy';
  type: 'action';
  unsanitizedApiName: 'flag-specification-discrepancy';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSpecificationDiscrepancy: flagSpecificationDiscrepancy = {
  apiName: 'flagSpecificationDiscrepancy',
  type: 'action',
  unsanitizedApiName: 'flag-specification-discrepancy',
  osdkMetadata: $osdkMetadata,
};
